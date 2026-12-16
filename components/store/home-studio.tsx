'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowLeft,
  Baby,
  BookOpen,
  Cake,
  FileCheck,
  Gem,
  GraduationCap,
  Mail,
  Moon,
  NotebookPen,
  Palette,
  PenLine,
  Printer,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'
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

const tileTints = [
  'bg-[#e7eefc]',
  'bg-[#f8ecee]',
  'bg-[#fbf3dc]',
  'bg-[#eef3fb]',
  'bg-[#f7f1e8]',
  'bg-[#e7eefc]',
  'bg-[#f8ecee]',
  'bg-[#fbf3dc]',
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

const shelfPlaceholders = [
  { title: 'توزيعات أعراس', note: 'تُطبع بالاسم والتاريخ', icon: Gem },
  { title: 'دفاتر ومهام', note: 'غلاف، اسم، وصفحات مهام', icon: NotebookPen },
  { title: 'دعوة وبطاقة', note: 'للخطوبة والعيد والميلاد', icon: Mail },
  { title: 'ستيكرات الحفلة', note: 'تفاصيل صغيرة بألوانك', icon: Sparkles },
]

function OccasionWord() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % occasions.length)
    }, 2200)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <span className="inline-block min-w-[8rem] text-[#c99212]" key={occasions[index]}>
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

  return (
    <main className="min-h-screen bg-[#faf7f2]">
      <section className="relative overflow-hidden">
        <div className="soft-wash soft-wash-blue" />
        <div className="soft-wash soft-wash-butter" />
        <div className="soft-wash soft-wash-blush" />
        <div className="container relative z-10 mx-auto grid items-center gap-16 px-4 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <h1 className="font-display max-w-xl text-balance text-4xl font-bold leading-[1.3] text-[#19387F] md:text-6xl">
              {heroTitle}
            </h1>
            <p className="font-display mt-5 text-2xl font-semibold text-[#19387F] md:text-3xl">
              لمناسبة <OccasionWord />
            </p>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#5c564e]">{heroSubtitle}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full bg-[#19387F] px-7 hover:bg-[#142d66]">
                <Link href="/shop">
                  تسوقي الآن <ArrowLeft className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-[#19387F]/20 bg-white px-7 text-[#19387F]">
                <Link href="/shop?filter=new">المجموعة الجديدة</Link>
              </Button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="hero-logo-stage relative w-full max-w-sm">
              <span className="hero-spark hero-spark-blue" aria-hidden />
              <span className="hero-spark hero-spark-gold" aria-hidden />
              <span className="hero-spark hero-spark-maroon" aria-hidden />
              <div className="hero-logo-bob">
                <div className="hero-logo-hover">
                  <div className="hero-logo-tilt">
                    <div className="hero-logo-card rounded-[2rem] bg-white p-6">
                      <div className="relative mx-auto aspect-square w-full max-w-[16rem] overflow-hidden rounded-[1.5rem] bg-[#eef3fb]">
                        <Image
                          src="/ink-mark.png"
                          alt="INK STORE"
                          fill
                          sizes="256px"
                          className="object-contain p-6"
                          priority
                        />
                      </div>
                      <div className="mt-5 space-y-2 px-2">
                        <div className="h-2 w-2/3 rounded-full bg-[#e7eefc]" />
                        <div className="h-2 w-full rounded-full bg-[#f4efe6]" />
                        <div className="h-2 w-1/2 rounded-full bg-[#f3e2b2]" />
                      </div>
                      <p className="font-display mt-4 text-center text-base font-semibold text-[#19387F]">دفاتر وتوزيعات، حسب طلبك</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#19387F] md:text-4xl">تسوّقي حسب المناسبة</h2>
              <p className="mt-2 text-[#5c564e]">أعراس، مواليد، أعياد، دفاتر، ودعوات</p>
            </div>
            <Button asChild variant="ghost" className="hidden text-[#19387F] sm:inline-flex">
              <Link href="/shop">
                عرض الكل <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {tiles.map((category, index) => {
              const Icon = categoryIcons[category.slug] || Sparkles
              return (
                <Link
                  key={category.id}
                  href={`/shop?category=${category.slug}`}
                  className="group flex min-h-44 flex-col justify-between rounded-3xl bg-[#faf7f2] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_-24px_rgba(25,56,127,0.35)]"
                >
                  <span className={cn('flex h-12 w-12 items-center justify-center rounded-2xl text-[#19387F]', tileTints[index % tileTints.length])}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="font-display mt-6 block text-lg font-bold leading-snug text-[#111111]">{category.name}</span>
                    <span className="mt-1 block text-sm text-[#5c564e]">{category.productCount} منتج</span>
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#faf7f2] py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#19387F] md:text-4xl">منتجات مميزة</h2>
              <p className="mt-2 text-[#5c564e]">اختيارات مميزة لك</p>
            </div>
            <Button asChild variant="outline" className="rounded-full border-[#19387F]/15 bg-white text-[#19387F]">
              <Link href="/shop">
                عرض الكل <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <PlaceholderShelf />
          )}
          {(bestSellers.length > 0 || newArrivals.length > 0) && (
            <div className="mt-16 grid gap-12 lg:grid-cols-2">
              {bestSellers.length > 0 && (
                <ProductGroup title="الأكثر مبيعاً" href="/shop?filter=bestseller" products={bestSellers} />
              )}
              {newArrivals.length > 0 && (
                <ProductGroup title="وصل حديثاً" href="/shop?filter=new" products={newArrivals} />
              )}
            </div>
          )}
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

      <section className="bg-white py-20 md:py-28">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-[#19387F] md:text-5xl">جهّزي مناسبتك مع إنك ستور</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-[#5c564e]">
            اختاري توزيعات الحفلة، أو اطلبي دفتراً وكتاباً يُطبع باسم من تحبين.
          </p>
          <Button asChild size="lg" className="mt-8 rounded-full bg-[#19387F] px-8 hover:bg-[#142d66]">
            <Link href="/shop">تسوقي الآن</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}

function ProductGroup({ title, href, products }: { title: string; href: string; products: Product[] }) {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-display text-2xl font-bold text-[#19387F]">{title}</h3>
        <Button asChild variant="ghost" className="text-[#19387F]">
          <Link href={href}>
            المزيد <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

function PlaceholderShelf() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
      {shelfPlaceholders.map((card) => (
        <Link
          key={card.title}
          href="/shop"
          className="rounded-3xl bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_-24px_rgba(25,56,127,0.3)]"
        >
          <span className="flex h-28 items-center justify-center rounded-2xl bg-[#eef3fb] text-[#19387F]">
            <card.icon className="h-8 w-8" />
          </span>
          <p className="mt-4 text-xs font-semibold text-[#c99212]">قريباً على الرف</p>
          <h3 className="font-display mt-1 text-lg font-bold text-[#111111]">{card.title}</h3>
          <p className="mt-1 text-sm text-[#5c564e]">{card.note}</p>
        </Link>
      ))}
    </div>
  )
}
