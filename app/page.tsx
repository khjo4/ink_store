'use client'

import { useState, useEffect, useLayoutEffect } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { HomeStudio } from '@/components/store/home-studio'
import type { Product, Currency } from '@/lib/types'
import type { Category } from '@/lib/types'

// ================================================
// تم إزالة getCurrencyLocal و formatPriceLocal
// لأنهما غير مستخدمين في هذا الملف (ProductCard يتولى التنسيق)
// ================================================

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [bestSellers, setBestSellers] = useState<Product[]>([])
  const [newArrivals, setNewArrivals] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [currency, setCurrency] = useState<Currency>('USD')
  const [settings, setSettings] = useState<any>(null)
  const [categories, setCategories] = useState<Category[]>([])

  // لا تسمح للمتصفح باستعادة موضع التمرير القديم عند تحديث الصفحة.
  // نكرر الضبط بعد انتهاء التحميل لأن ارتفاع الصفحة يتغير عند ظهور المحتوى.
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    const html = document.documentElement
    const previousBehavior = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo(0, 0)
      html.style.scrollBehavior = previousBehavior
    })

    return () => window.cancelAnimationFrame(frame)
  }, [loading, settings])

  // جلب الأقسام من API
  // جلب الأقسام من API
useEffect(() => {
  async function fetchCategories() {
    try {
      const response = await fetch('/api/categories', { cache: 'no-store' })
      const data = await response.json()
      // ✅ معالجة البيانات بشكل صحيح
      const categoriesArray = Array.isArray(data) ? data : data.categories || []
      setCategories(categoriesArray)
    } catch (error) {
      console.error('Error fetching categories:', error)
      setCategories([]) // ✅ في حالة الخطأ، نضع مصفوفة فاضية
    }
  }
  fetchCategories()
}, [])

  // جلب الإعدادات من API
  useEffect(() => {
    async function fetchSettings() {
      try {
        const response = await fetch('/api/settings', { cache: 'no-store' })
        const data = await response.json()
        setSettings(data)
      } catch (error) {
        console.error('Error fetching settings:', error)
      }
    }
    fetchSettings()
  }, [])

  // جلب المنتجات من API (محسّن)
  useEffect(() => {
    async function fetchProducts() {
      try {
        // ✅ تحسين الأداء: جلب المنتجات المميزة فقط
        const response = await fetch('/api/products?limit=20')
        const data = await response.json()
        const allProducts = Array.isArray(data) ? data : data.products || []
        
        setFeaturedProducts(allProducts.filter((p: Product) => p.featured).slice(0, 8))
        setBestSellers(allProducts.filter((p: Product) => p.bestSeller).slice(0, 4))
        setNewArrivals(allProducts.filter((p: Product) => p.newArrival).slice(0, 4))
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
    
    // ✅ تحديث العملة من localStorage
    const savedCurrency = localStorage.getItem('ink_currency')
    setCurrency((savedCurrency === 'SYP' ? 'SYP' : 'USD') as Currency)

    const handleCurrencyChange = () => {
      const newCurrency = localStorage.getItem('ink_currency')
      setCurrency((newCurrency === 'SYP' ? 'SYP' : 'USD') as Currency)
    }
    window.addEventListener('currencyChanged', handleCurrencyChange)
    return () => window.removeEventListener('currencyChanged', handleCurrencyChange)
  }, [])

  const heroTitle =
    settings?.heroTitle || settings?.hero_title || 'توزيعات لمناسبتك، ودفاتر تُطبع لك'
  const heroSubtitle =
    settings?.heroSubtitle ||
    settings?.hero_subtitle ||
    'نجهّز توزيعات الحفلات والأعراس، ونطبع دفاتر وكتباً بتصميم يخصّ طلبك.'

  if (loading) {
    return (
      <>
        <Header />
        <main className="flex min-h-screen items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-primary" />
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <HomeStudio
        heroTitle={heroTitle}
        heroSubtitle={heroSubtitle}
        categories={categories}
        featuredProducts={featuredProducts}
        bestSellers={bestSellers}
        newArrivals={newArrivals}
      />
      <Footer />
    </>
  )
}
