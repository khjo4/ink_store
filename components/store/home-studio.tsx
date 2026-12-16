'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowLeft,
  Baby,
  BookOpen,
  Cake,
  DollarSign,
  FileCheck,
  Gem,
  GraduationCap,
  Mail,
  Moon,
  NotebookPen,
  Palette,
  PenLine,
  Printer,
  Shield,
  Sparkles,
  Truck,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'
import { StoreImage } from '@/components/store-image'
import { cn } from '@/lib/utils'
import { STARTER_CATEGORIES } from '@/lib/catalog'
import type { Category, Product } from '@/lib/types'

const occasions = ['أعراس', 'مواليد', 'تخرّج', 'أعياد ميلاد', 'رمضان']

const categoryIcons: Record<string, LucideIcon> = {
  'wedding-engagement': Gem,
  'newborn-welcome': Baby,
  'kids-parties': Cake,
  graduation: GraduationCap,
  'ramadan-eid': Moon,
  'custom-notebooks': NotebookPen,
  'printed-books': BookOpen,
  'stickers-cards-invitations': Mail,
}

const tileLooks = [
  'bg-[#19387F] text-white sm:col-span-2 sm:row-span-2',
  'bg-[#740A1F] text-white',
  'bg-[#EAA716] text-[#111111]',
  'bg-[#3d62c0] text-white',
  'bg-[#f6d98a] text-[#111111] sm:col-span-2',
  'bg-[#111111] text-white',
  'bg-[#c45c6e] text-white',
  'bg-[#dbe4ff] text-[#19387F] sm:col-span-2',
]

const orderSteps = [
  {
    step: '1',
    icon: Palette,
    title: 'اختاري التصميم',
    description: 'تصفّحي المتجر واختاري التوزيعات، أو الدفتر والكتاب الذي يناسب مناسبتك.',
  },
  {
    step: '2',
    icon: PenLine,
    title: 'خصّصيه',
    description: 'أرسلي الاسم، التاريخ، المناسبة، والألوان التي تحبينها لنجهّز التفاصيل على ذوقك.',
  },
  {
    step: '3',
    icon: FileCheck,
    title: 'نرسل لك نموذجاً',
    description: 'قبل الطباعة يصلك نموذج للموافقة. راجعيه وعدّلي ما يلزم قبل أن نبدأ.',
  },
  {
    step: '4',
    icon: Printer,
    title: 'نطبع ونوصّل',
    description: 'بعد موافقتك نطبع الطلب بعناية ونوصّله إلى عنوانك.',
  },
]

const features = [
  { icon: Sparkles, title: 'طباعة حسب الطلب', description: 'دفاتر وكتب بتصميمك', tone: 'bg-[#19387F] text-white' },
  { icon: Truck, title: 'شحن سريع', description: 'توصيل لجميع المحافظات', tone: 'bg-[#740A1F] text-white' },
  { icon: Shield, title: 'دفع يناسبك', description: 'عند الاستلام أو تحويل', tone: 'bg-[#111111] text-white' },
  { icon: DollarSign, title: 'لكل مناسبة', description: 'أعراس، مواليد، وأعياد', tone: 'bg-white text-[#19387F]' },
]

const shelfPlaceholders = [
  { title: 'توزيعات أعراس', note: 'تُطبع بالاسم والتاريخ', tone: 'bg-[#740A1F]', icon: Gem },
  { title: 'دفتر مخصّص', note: 'غلاف وداخل حسب طلبك', tone: 'bg-[#19387F]', icon: NotebookPen },
  { title: 'دعوة وبطاقة', note: 'للخطوبة والعيد والميلاد', tone: 'bg-[#EAA716]', icon: Mail },
  { title: 'ستيكرات الحفلة', note: 'تفاصيل صغيرة بألوانك', tone: 'bg-[#111111]', icon: Sparkles },
]

function isRealPhoto(src?: string) {
  if (!src) return false
  return !src.includes('placeholder')
}

function OccasionWord() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % occasions.length)
    }, 1700)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <span className="inline-block min-w-[7.5rem] text-[#EAA716]" key={occasions[index]}>
      {occasions[index]}
    </span>
  )
}

export function HomeStudio({
  heroTitle,
  heroSubtitle,
  categories,
  featuredProducts,
  bestSellers,
  newArrivals,
}: {
  heroTitle: string
  heroSubtitle: string
  categories: Category[]
  featuredProducts: Product[]
  bestSellers: Product[]
  newArrivals: Product[]
}) {
  const [liveStep, setLiveStep] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveStep((current) => (current + 1) % orderSteps.length)
    }, 1600)
    return () => window.clearInterval(timer)
  }, [])

  const tiles =
    categories.length > 0
      ? categories
      : STARTER_CATEGORIES.map((category) => ({
          id: category.slug,
          name: category.name,
          nameEn: category.nameEn,
          slug: category.slug,
          image: category.image,
          productCount: 0,
        }))

  const marquee = [...STARTER_CATEGORIES, ...STARTER_CATEGORIES]

  return (
    <main className="min-h-screen bg-[#eef2ff]">
      <section className="relative overflow-hidden bg-[#10245a]">
        <div className="blob blob-blue" />
        <div className="blob blob-gold" />
        <div className="blob blob-maroon" />
        <div className="blob blob-sky" />
        <div className="container relative z-10 mx-auto grid items-center gap-10 px-4 py-12 md:py-20 lg:grid-cols-2 lg:gap-14">
          <div className="rounded-[2rem] bg-white/80 p-6 shadow-[0_30px_80px_-36px_rgba(0,0,0,0.55)] backdrop-blur-xl md:p-10">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#19387F] px-3 py-1 text-xs font-bold text-white">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#EAA716]" />
              استوديو طباعة للمناسبات
            </p>
            <h1 className="font-display text-balance text-4xl font-bold leading-[1.25] text-[#111111] md:text-6xl">
              {heroTitle}
            </h1>
            <p className="font-display mt-4 text-2xl font-bold text-[#19387F] md:text-3xl">
              لمناسبة <OccasionWord />
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#333]">{heroSubtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="joy-pulse gap-2 rounded-full bg-[#19387F] px-7 hover:bg-[#10245a]">
                <Link href="/shop">
                  تسوقي الآن <ArrowLeft className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-[#111] bg-white px-7">
                <Link href="/shop?filter=new">المجموعة الجديدة</Link>
              </Button>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                ['8', 'أقسام فرحة'],
                ['4', 'خطوات للطلب'],
                ['100%', 'حسب طلبك'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-[#111111] px-3 py-3 text-center text-white">
                  <p className="font-display text-2xl font-bold text-[#EAA716]">{value}</p>
                  <p className="text-xs text-white/75">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto h-56 w-full max-w-lg lg:h-[32rem]">
            <div className="card-drift absolute inset-e-2 top-2 w-48 rounded-[1.6rem] bg-[#EAA716] p-4 text-[#111111] shadow-2xl md:w-56">
              <NotebookPen className="mb-3 h-8 w-8" />
              <p className="font-display text-xl font-bold">دفتر باسمك</p>
              <div className="mt-4 space-y-2">
                <div className="h-2 rounded-full bg-[#111]/20" />
                <div className="h-2 w-4/5 rounded-full bg-[#111]/20" />
                <div className="h-2 w-2/3 rounded-full bg-[#19387F]" />
              </div>
            </div>
            <div className="card-drift-late absolute inset-s-2 bottom-2 w-56 rounded-[1.8rem] bg-white p-3 shadow-2xl md:w-64">
              <div className="relative aspect-square overflow-hidden rounded-[1.2rem] bg-[#19387F]">
                <Image src="/ink-mark.png" alt="INK STORE" fill sizes="240px" className="object-contain p-4" priority />
              </div>
              <p className="font-display mt-3 text-center text-lg font-bold text-[#111111]">توزيعات تُطبع لفرحتك</p>
            </div>
            <span className="card-drift absolute end-6 top-1/2 h-5 w-5 rounded-full bg-[#740A1F]" />
            <span className="card-drift-late absolute start-8 top-8 h-4 w-4 rounded-full bg-white" />
          </div>
        </div>
      </section>

      <div className="overflow-hidden bg-[#19387F] py-4 text-white" dir="ltr">
        <div className="marquee-track">
          {marquee.map((category, index) => (
            <span key={`${category.slug}-${index}`} className="mx-5 inline-flex items-center gap-3 font-display text-xl font-bold" dir="rtl">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EAA716]" />
              {category.name}
            </span>
          ))}
        </div>
      </div>

      <section className="bg-[#EAA716] py-10 md:py-14">
        <div className="container mx-auto grid gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article key={feature.title} className={cn('tilt-card rounded-[1.6rem] p-5 shadow-lg', feature.tone)}>
              <feature.icon className="mb-4 h-7 w-7" />
              <h2 className="font-display text-xl font-bold">{feature.title}</h2>
              <p className="mt-1 text-sm opacity-80">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#111111] py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-end justify-between gap-4 text-white">
            <div>
              <h2 className="font-display text-3xl font-bold md:text-5xl">تسوّقي حسب المناسبة</h2>
              <p className="mt-2 text-white/70">أعراس، مواليد، أعياد، دفاتر، ودعوات</p>
            </div>
            <Button asChild variant="secondary" className="hidden rounded-full bg-[#EAA716] text-[#111] hover:bg-[#f3c85a] sm:inline-flex">
              <Link href="/shop">
                عرض الكل <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {tiles.map((category, index) => {
              const Icon = categoryIcons[category.slug] || Sparkles
              const photo = isRealPhoto(category.image)
              return (
                <Link
                  key={category.id}
                  href={`/shop?category=${category.slug}`}
                  className={cn(
                    'tilt-card relative flex min-h-44 flex-col justify-between overflow-hidden rounded-[1.7rem] p-5 shadow-xl',
                    tileLooks[index % tileLooks.length]
                  )}
                >
                  {photo && (
                    <StoreImage
                      src={category.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover opacity-40"
                    />
                  )}
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="relative z-10">
                    <span className={cn('font-display block font-bold leading-snug', index === 0 ? 'text-2xl md:text-4xl' : 'text-base md:text-xl')}>
                      {category.name}
                    </span>
                    <span className="mt-1 block text-sm opacity-80">{category.productCount} منتج</span>
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <Shelf
        title="منتجات مميزة"
        subtitle="اختيارات مميزة لك"
        href="/shop"
        products={featuredProducts}
        tone="bg-[#dbe4ff]"
      />

      <section className="bg-[#fff4d2] py-16 md:py-20">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2">
          <ShelfColumn title="الأكثر مبيعاً" href="/shop?filter=bestseller" products={bestSellers} />
          <ShelfColumn title="وصل حديثاً" href="/shop?filter=new" products={newArrivals} />
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-bl from-[#19387F] via-[#2a3f86] to-[#740A1F] py-16 text-white md:py-24">
        <div className="blob blob-gold opacity-50" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="font-display text-4xl font-bold md:text-5xl">كيف بتطلبي؟</h2>
            <p className="mt-3 text-lg text-white/80">أربع خطوات من اختيار التصميم حتى يوصل طلبك.</p>
          </div>
          <ol className="grid gap-4 md:grid-cols-4">
            {orderSteps.map((step, index) => (
              <li
                key={step.step}
                className={cn(
                  'rounded-[1.6rem] border border-white/15 bg-white/10 p-5 backdrop-blur-md',
                  liveStep === index && 'step-live bg-white text-[#111111]'
                )}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className={cn('flex h-11 w-11 items-center justify-center rounded-full font-display text-lg font-bold', liveStep === index ? 'bg-[#19387F] text-white' : 'bg-[#EAA716] text-[#111]')}>
                    {step.step}
                  </span>
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold">{step.title}</h3>
                <p className={cn('mt-2 text-sm leading-relaxed', liveStep === index ? 'text-[#333]' : 'text-white/80')}>
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <Button asChild size="lg" className="joy-pulse rounded-full bg-[#EAA716] px-8 text-[#111] hover:bg-[#f6d98a]">
              <Link href="/shop">
                ابدئي من المتجر <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-[#EAA716] py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="rounded-[2rem] bg-[#111111] px-6 py-12 text-center text-white md:px-12 md:py-16">
            <h2 className="font-display text-3xl font-bold md:text-5xl">جهّزي مناسبتك مع إنك ستور</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/75">
              اختاري توزيعات الحفلة، أو اطلبي دفتراً وكتاباً يُطبع باسم من تحبين.
            </p>
            <Button asChild size="lg" className="joy-pulse mt-8 rounded-full bg-[#19387F] px-8 hover:bg-[#10245a]">
              <Link href="/shop">تسوقي الآن</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}

function Shelf({
  title,
  subtitle,
  href,
  products,
  tone,
}: {
  title: string
  subtitle: string
  href: string
  products: Product[]
  tone: string
}) {
  return (
    <section className={cn('py-16 md:py-20', tone)}>
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#111] md:text-5xl">{title}</h2>
            <p className="mt-2 text-[#333]">{subtitle}</p>
          </div>
          <Button asChild variant="outline" className="rounded-full border-[#111] bg-white">
            <Link href={href}>
              عرض الكل <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <PlaceholderShelf />
        )}
      </div>
    </section>
  )
}

function ShelfColumn({ title, href, products }: { title: string; href: string; products: Product[] }) {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-3xl font-bold text-[#111]">{title}</h2>
        <Button asChild variant="ghost" className="rounded-full">
          <Link href={href}>
            المزيد <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
      </div>
      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <PlaceholderShelf compact />
      )}
    </div>
  )
}

function PlaceholderShelf({ compact = false }: { compact?: boolean }) {
  const cards = compact ? shelfPlaceholders.slice(0, 2) : shelfPlaceholders
  return (
    <div className={cn('grid gap-3', compact ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4')}>
      {cards.map((card) => (
        <Link
          key={card.title}
          href="/shop"
          className="tilt-card overflow-hidden rounded-[1.6rem] bg-white shadow-xl"
        >
          <div className={cn('flex h-36 items-center justify-center text-white md:h-44', card.tone)}>
            <card.icon className="h-10 w-10" />
          </div>
          <div className="p-4">
            <p className="text-xs font-bold text-[#19387F]">قريباً على الرف</p>
            <h3 className="font-display mt-1 text-lg font-bold text-[#111]">{card.title}</h3>
            <p className="mt-1 text-sm text-[#555]">{card.note}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
