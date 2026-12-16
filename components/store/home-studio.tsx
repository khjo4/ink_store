'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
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
import { Reveal, RevealGroup, RevealItem } from '@/components/store/reveal'
import { cn } from '@/lib/utils'
import { STARTER_CATEGORIES } from '@/lib/catalog'
import type { Category, Product } from '@/lib/types'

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

const tileTints = [
  'bg-primary/10 text-primary',
  'bg-maroon/10 text-maroon',
  'bg-accent/25 text-foreground',
  'bg-foreground/5 text-foreground',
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
  { icon: Sparkles, title: 'طباعة حسب الطلب', description: 'دفاتر وكتب بتصميمك' },
  { icon: Truck, title: 'شحن سريع', description: 'توصيل لجميع المحافظات' },
  { icon: Shield, title: 'دفع يناسبك', description: 'عند الاستلام أو تحويل' },
  { icon: DollarSign, title: 'لكل مناسبة', description: 'أعراس، مواليد، وأعياد' },
]

function isRealPhoto(src?: string) {
  if (!src) return false
  return !src.includes('placeholder')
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
  const reduce = useReducedMotion()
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

  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden">
        <div className="paper-wash absolute inset-0" />
        <div className="halftone absolute inset-0" />
        <div className="pointer-events-none absolute -top-16 inset-e-[-4rem] h-64 w-64 rounded-full bg-primary/15 blur-3xl ink-float" />
        <div className="pointer-events-none absolute bottom-0 inset-s-[-3rem] hidden h-72 w-72 rounded-full bg-accent/25 blur-3xl ink-float-slow md:block" />
        <div className="pointer-events-none absolute top-24 inset-s-10 hidden h-24 w-24 rounded-full bg-maroon/15 blur-2xl md:block" />

        <div className="container relative z-10 mx-auto grid items-center gap-8 px-4 py-10 md:gap-12 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <motion.div
            className="order-2 text-center lg:order-1 lg:text-start"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/80 px-3 py-1 text-xs font-semibold text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              استوديو طباعة للمناسبات
            </p>
            <h1 className="font-display mb-5 text-balance text-4xl font-bold leading-[1.25] text-foreground md:text-5xl lg:text-6xl">
              {heroTitle}
            </h1>
            <p className="mx-auto mb-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground lg:mx-0">
              {heroSubtitle}
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button asChild size="lg" className="gap-2 rounded-full px-7">
                <Link href="/shop">
                  تسوقي الآن <ArrowLeft className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full bg-card/70 px-7">
                <Link href="/shop?filter=new">المجموعة الجديدة</Link>
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-3 text-xs font-medium text-muted-foreground lg:justify-start">
              <span className="h-3 w-3 rounded-full bg-maroon" />
              <span className="h-3 w-3 rounded-full bg-foreground" />
              <span className="h-3 w-3 rounded-full bg-accent" />
              <span className="h-3 w-3 rounded-full bg-primary" />
              <span>ألوان الطباعة: عنابي، حبر، ذهبي، أزرق</span>
            </div>
          </motion.div>

          <div className="relative order-1 mx-auto h-64 w-full max-w-md lg:order-2 lg:h-[28rem]">
            <div className={cn('absolute inset-e-2 top-2 w-40 rounded-2xl border border-border bg-card p-4 shadow-xl crop-marks md:top-6 md:w-44', !reduce && 'ink-float')}>
              <div className="mb-3 h-2 w-16 rounded-full bg-primary/30" />
              <div className="space-y-2">
                <div className="h-1.5 w-full rounded-full bg-muted" />
                <div className="h-1.5 w-5/6 rounded-full bg-muted" />
                <div className="h-1.5 w-2/3 rounded-full bg-accent/70" />
              </div>
              <p className="mt-4 font-display text-sm font-bold">دفتر باسمك</p>
            </div>
            <div className={cn('absolute inset-s-3 bottom-2 w-44 rounded-3xl border border-border bg-card p-3 shadow-2xl md:inset-s-4 md:bottom-4 md:w-52', !reduce && 'ink-float-slow')}>
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-mist">
                <Image
                  src="/ink-mark.png"
                  alt="INK STORE"
                  fill
                  sizes="208px"
                  className="object-contain p-4"
                  priority
                />
              </div>
              <p className="mt-3 text-center font-display text-sm font-bold">توزيعات تُطبع لفرحتك</p>
            </div>
            <span className="absolute end-8 bottom-16 h-4 w-4 rounded-full bg-accent" />
            <span className="absolute start-10 top-16 h-3 w-3 rounded-full bg-maroon" />
            <span className="absolute end-16 top-28 h-2.5 w-2.5 rounded-full bg-primary" />
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-card">
        <div className="container mx-auto grid grid-cols-2 gap-4 px-4 py-8 md:grid-cols-4 md:py-10">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-start gap-3 rounded-2xl px-2 py-2">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-sm font-bold md:text-base">{feature.title}</h2>
                <p className="text-xs text-muted-foreground md:text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="container mx-auto px-4">
          <Reveal className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="section-title">تسوّقي حسب المناسبة</h2>
              <p className="section-subtitle">أعراس، مواليد، أعياد، دفاتر، ودعوات</p>
            </div>
            <Button variant="ghost" asChild className="hidden gap-1 sm:flex">
              <Link href="/shop">
                عرض الكل <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
          <RevealGroup className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {tiles.map((category, index) => {
              const Icon = categoryIcons[category.slug] || Sparkles
              const photo = isRealPhoto(category.image)
              return (
                <RevealItem key={category.id}>
                  <Link
                    href={`/shop?category=${category.slug}`}
                    className="group relative block aspect-4/5 overflow-hidden rounded-3xl border border-border/70 bg-card shadow-[0_16px_40px_-32px_rgba(17,17,17,0.55)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-28px_rgba(25,56,127,0.4)]"
                  >
                    {photo ? (
                      <StoreImage
                        src={category.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className={cn('absolute inset-0 paper-wash', tileTints[index % tileTints.length])} />
                    )}
                    <div className="absolute inset-0 bg-linear-to-t from-foreground/80 via-foreground/10 to-transparent" />
                    <div className="absolute inset-x-0 top-0 h-1 cmyk-bar opacity-80" />
                    <div className="absolute inset-s-4 top-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-card/90 text-primary shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <h3 className="font-display text-base font-bold leading-snug md:text-lg">{category.name}</h3>
                      <p className="mt-1 text-xs text-white/80">{category.productCount} منتج</p>
                    </div>
                  </Link>
                </RevealItem>
              )
            })}
          </RevealGroup>
        </div>
      </section>

      <ProductBand title="منتجات مميزة" subtitle="اختيارات مميزة لك" href="/shop" products={featuredProducts} />

      <section className="page-section">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2 lg:gap-14">
          <ProductColumn title="الأكثر مبيعاً" href="/shop?filter=bestseller" products={bestSellers} />
          <ProductColumn title="وصل حديثاً" href="/shop?filter=new" products={newArrivals} />
        </div>
      </section>

      <section className="page-section paper-wash">
        <div className="container mx-auto px-4">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="section-title">كيف بتطلبي؟</h2>
            <p className="section-subtitle">أربع خطوات من اختيار التصميم حتى يوصل طلبك.</p>
          </Reveal>
          <RevealGroup className="relative grid gap-4 md:grid-cols-4 md:gap-5">
            <div className="pointer-events-none absolute inset-x-10 top-9 hidden h-px bg-linear-to-l from-primary via-accent to-maroon md:block" />
            {orderSteps.map((step, index) => (
              <RevealItem key={step.step}>
                <article className="store-surface relative h-full bg-card p-5 md:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground shadow-sm">
                      {step.step}
                    </span>
                    <span
                      className={cn(
                        'flex h-11 w-11 items-center justify-center rounded-2xl',
                        index === 1 && 'bg-accent/30 text-foreground',
                        index === 2 && 'bg-maroon/10 text-maroon',
                        index !== 1 && index !== 2 && 'bg-primary/10 text-primary'
                      )}
                    >
                      <step.icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="font-display mb-2 text-lg font-bold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
          <div className="mt-10 text-center">
            <Button asChild size="lg" className="gap-2 rounded-full px-7">
              <Link href="/shop">
                ابدئي من المتجر <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-[#111111] px-6 py-12 text-white md:px-12 md:py-16">
              <div className="cmyk-bar absolute inset-x-0 top-0 h-1.5" />
              <div className="halftone absolute inset-0 opacity-30" />
              <div className="relative z-10 mx-auto max-w-2xl text-center">
                <h2 className="font-display mb-3 text-3xl font-bold md:text-4xl">جهّزي مناسبتك مع إنك ستور</h2>
                <p className="mb-8 text-white/75">
                  اختاري توزيعات الحفلة، أو اطلبي دفتراً وكتاباً يُطبع باسم من تحبين.
                </p>
                <Button asChild size="lg" className="rounded-full bg-accent px-8 text-foreground hover:bg-accent/90">
                  <Link href="/shop">تسوقي الآن</Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

function ProductBand({
  title,
  subtitle,
  href,
  products,
}: {
  title: string
  subtitle: string
  href: string
  products: Product[]
}) {
  return (
    <section className="page-section bg-secondary/40">
      <div className="container mx-auto px-4">
        <Reveal className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="section-title">{title}</h2>
            <p className="section-subtitle">{subtitle}</p>
          </div>
          <Button variant="ghost" asChild className="gap-1">
            <Link href={href}>
              عرض الكل <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        </Reveal>
        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyShelf />
        )}
      </div>
    </section>
  )
}

function ProductColumn({
  title,
  href,
  products,
}: {
  title: string
  href: string
  products: Product[]
}) {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">{title}</h2>
        <Button variant="ghost" size="sm" asChild className="gap-1">
          <Link href={href}>
            المزيد <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
      </div>
      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyShelf />
      )}
    </div>
  )
}

function EmptyShelf() {
  return (
    <div className="rounded-3xl border border-dashed border-primary/25 bg-card/70 px-6 py-10 text-center">
      <p className="font-display text-lg font-bold">التشكيلة تُجهَّز على المطبعة</p>
      <p className="mt-2 text-sm text-muted-foreground">تصفّحي الأقسام، والقطع الجديدة تظهر هنا فور إضافتها.</p>
    </div>
  )
}
