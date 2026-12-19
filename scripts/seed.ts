/**
 * Idempotent setup for an empty INK STORE database.
 *
 *   npm run seed -- --email you@example.com --password 'your-password'
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='your-password' npm run seed
 *
 * Inserts settings id=1, one admin, and starter categories when they are
 * missing. A second run leaves existing rows alone and does not reset a password.
 */
import { existsSync, readFileSync } from 'fs'
import { resolve } from 'path'
import bcrypt from 'bcryptjs'
import type { Pool, RowDataPacket } from 'mysql2/promise'
import { createAdmin, getAdminByEmail, getPool } from '../lib/db'
import { STARTER_CATEGORIES } from '../lib/catalog'
import { defaultSettingsInput } from '../lib/store-defaults'

type ColumnInfo = RowDataPacket & {
  Field: string
  Null: string
  Default: unknown
  Extra: string
}

function loadEnvFile() {
  const path = resolve(process.cwd(), '.env')
  if (!existsSync(path)) return
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (process.env[key] === undefined) process.env[key] = value
  }
}

function argValue(flag: string): string | undefined {
  const args = process.argv.slice(2)
  const index = args.indexOf(flag)
  if (index === -1) return undefined
  const value = args[index + 1]
  if (!value || value.startsWith('--')) return undefined
  return value
}

function isAuto(column: ColumnInfo) {
  return String(column.Extra || '').toLowerCase().includes('auto_increment')
}

async function raw(pool: Pool, sql: string, params: unknown[] = []) {
  const [rows] = await pool.query(sql, params)
  return rows
}

async function columns(pool: Pool, table: string) {
  return (await raw(pool, `SHOW COLUMNS FROM \`${table}\``)) as ColumnInfo[]
}

async function insertAdaptive(
  pool: Pool,
  table: string,
  data: Record<string, unknown>
) {
  const cols = await columns(pool, table)
  const known = new Map(cols.map((column) => [column.Field, column]))
  const fields: string[] = []
  const values: unknown[] = []

  for (const [key, value] of Object.entries(data)) {
    if (!known.has(key)) continue
    fields.push(key)
    values.push(value)
  }

  for (const column of cols) {
    if (fields.includes(column.Field)) continue
    if (column.Null === 'YES' || column.Default !== null || isAuto(column)) continue
    throw new Error(
      `Column ${table}.${column.Field} is required and the seed has no value for it.`
    )
  }

  if (fields.length === 0) {
    throw new Error(`No columns to insert into ${table}`)
  }

  const sql = `INSERT INTO \`${table}\` (${fields
    .map((field) => `\`${field}\``)
    .join(', ')}) VALUES (${fields.map(() => '?').join(', ')})`
  await raw(pool, sql, values)
}

async function seedSettings(pool: Pool) {
  const existing = (await raw(pool, 'SELECT id FROM settings WHERE id = 1')) as RowDataPacket[]
  if (existing.length > 0) {
    console.log('settings: row id=1 already exists, left unchanged')
    return
  }

  const settings = defaultSettingsInput
  await insertAdaptive(pool, 'settings', {
    id: 1,
    store_name: settings.storeName,
    store_name_en: settings.storeNameEn,
    currency: settings.currency,
    exchange_rate: settings.exchangeRate,
    free_shipping_threshold: settings.freeShippingThreshold,
    shipping_cost: settings.shippingCost,
    contact_email: settings.contactEmail,
    contact_phone: settings.contactPhone || null,
    whatsapp_number: settings.whatsappNumber,
    instagram_url: settings.instagramUrl,
    facebook_url: settings.facebookUrl,
    whatsapp_url: settings.whatsappUrl,
    hero_title: settings.heroTitle,
    hero_subtitle: settings.heroSubtitle,
    announcement: settings.announcement,
    announcement_active: settings.announcementActive ? 1 : 0,
  })
  console.log('settings: inserted row id=1')
}

async function seedAdmin(pool: Pool, email: string, password: string, name: string) {
  const existing = await getAdminByEmail(email)
  if (existing) {
    console.log(`admin: ${email} already exists, left unchanged`)
    return
  }

  const cols = await columns(pool, 'admins')
  const idColumn = cols.find((column) => column.Field === 'id')
  if (!idColumn || !isAuto(idColumn)) {
    const created = await createAdmin({ name, email, password })
    console.log(`admin: created ${created.email} (${created.id})`)
    return
  }

  const hashed = await bcrypt.hash(password, 10)
  await insertAdaptive(pool, 'admins', {
    name,
    email: email.toLowerCase(),
    password: hashed,
  })
  console.log(`admin: created ${email.toLowerCase()}`)
}

const ORDER_COLUMNS = ['sort_order', 'position', 'display_order']
const NAME_COLUMNS = ['name', 'name_en', 'description', 'description_en'] as const

const RENAMED_SLUGS = new Set(['kids-parties', 'custom-notebooks'])

async function updateCategoryOrder(
  pool: Pool,
  cols: ColumnInfo[],
  slug: string,
  position: number
) {
  const present = ORDER_COLUMNS.filter((name) => cols.some((column) => column.Field === name))
  if (present.length === 0) return
  const assignments = present.map((name) => `\`${name}\` = ?`).join(', ')
  await raw(pool, `UPDATE categories SET ${assignments} WHERE slug = ?`, [
    ...present.map(() => position),
    slug,
  ])
}

async function updateStarterName(
  pool: Pool,
  cols: ColumnInfo[],
  category: (typeof STARTER_CATEGORIES)[number]
) {
  const values: Record<string, string> = {
    name: category.name,
    name_en: category.nameEn,
    description: category.description,
    description_en: category.descriptionEn,
  }
  const present = NAME_COLUMNS.filter((name) => cols.some((column) => column.Field === name))
  if (present.length === 0) return
  const assignments = present.map((name) => `\`${name}\` = ?`).join(', ')
  await raw(pool, `UPDATE categories SET ${assignments} WHERE slug = ?`, [
    ...present.map((name) => values[name]),
    category.slug,
  ])
}

async function seedCategories(pool: Pool) {
  const cols = await columns(pool, 'categories')
  const idColumn = cols.find((column) => column.Field === 'id')
  const idIsAuto = idColumn ? isAuto(idColumn) : true
  let inserted = 0
  let skipped = 0

  for (const [index, category] of STARTER_CATEGORIES.entries()) {
    const position = index + 1
    const existing = (await raw(pool, 'SELECT slug FROM categories WHERE slug = ?', [
      category.slug,
    ])) as RowDataPacket[]
    if (existing.length > 0) {
      await updateCategoryOrder(pool, cols, category.slug, position)
      if (RENAMED_SLUGS.has(category.slug)) {
        await updateStarterName(pool, cols, category)
      }
      skipped += 1
      continue
    }

    const row: Record<string, unknown> = {
      name: category.name,
      name_en: category.nameEn,
      slug: category.slug,
      image: category.image,
      icon: category.icon,
      description: category.description,
      description_en: category.descriptionEn,
      product_count: 0,
      sort_order: position,
      position,
      display_order: position,
    }
    if (idColumn && !idIsAuto) row.id = category.slug
    await insertAdaptive(pool, 'categories', row)
    inserted += 1
  }

  console.log(`categories: inserted ${inserted}, already present ${skipped}`)
}

async function main() {
  loadEnvFile()

  const email = (argValue('--email') || process.env.ADMIN_EMAIL || '').trim()
  const password = argValue('--password') || process.env.ADMIN_PASSWORD || ''
  const name = (argValue('--name') || process.env.ADMIN_NAME || 'مدير إنك ستور').trim()

  if (!email || !password) {
    console.error(
      'Missing admin credentials. Pass --email and --password, or set ADMIN_EMAIL and ADMIN_PASSWORD.'
    )
    process.exitCode = 1
    return
  }

  const pool = getPool()
  try {
    await seedSettings(pool)
    await seedAdmin(pool, email, password, name)
    await seedCategories(pool)
    console.log('Seed finished.')
  } finally {
    await pool.end()
  }
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error)
  console.error(message)
  process.exitCode = 1
})
