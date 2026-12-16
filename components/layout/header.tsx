'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, ShoppingBag, Heart, Search, User, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { cn, formatPrice, fetchExchangeRate } from '@/lib/utils'
import type { Currency, Category } from '@/lib/types'
import { useAdminSession } from '@/hooks/use-admin-session'
import { getCart, getWishlistIds } from '@/lib/cart-wishlist'

const navLinks = [
  { href: '/', label: 'الرئيسية' },
  { href: '/shop', label: 'المتجر' },
  { href: '/shop?filter=new', label: 'وصل حديثاً' },
  { href: '/shop?filter=sale', label: 'تخفيضات' },
]

const getCartCount = (): number => {
  return getCart().reduce((sum, item) => sum + (item.quantity || 0), 0)
}
export function Header() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [wishlistCount, setWishlistCount] = useState(0)
  const [currency, setCurrentCurrency] = useState<Currency>('USD')
  const [exchangeRate, setExchangeRate] = useState(14500)
  const [formattedExchangeRate, setFormattedExchangeRate] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false)
  const { isAdmin } = useAdminSession()
  const [settings, setSettings] = useState<any>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [user, setUser] = useState<any>(null);
const [userLoading, setUserLoading] = useState(true);

useEffect(() => {
  const fetchUser = async () => {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user || null);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setUserLoading(false);
    }
  };
  fetchUser();
}, []);

  // جلب الإعدادات من API
  useEffect(() => {
    fetch('/api/settings', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(err => console.error('Error fetching settings:', err))
  }, [])

  // جلب الأقسام من API
useEffect(() => {
  fetch('/api/categories', { cache: 'no-store' })
    .then(res => res.json())
    .then(data => {
      const categoriesArray = Array.isArray(data) ? data : data.categories || []
      setCategories(categoriesArray)
    })
    .catch(err => console.error('Error fetching categories:', err))
}, [])

  // ✅ تحميل العملة وسعر الصرف
  useEffect(() => {
    let cancelled = false

    const loadCurrency = async () => {
      const savedCurrency = localStorage.getItem('ink_currency')
      const currentCurrency = (savedCurrency === 'SYP' ? 'SYP' : 'USD') as Currency
      const rate = await fetchExchangeRate()
      if (cancelled) return

      setCurrentCurrency(currentCurrency)
      setExchangeRate(rate)
      setFormattedExchangeRate(
        currentCurrency === 'SYP' ? formatPrice(1, 'SYP', rate) : ''
      )
    }

    loadCurrency()

    const handleCurrencyChange = () => {
      void loadCurrency()
    }

    window.addEventListener('currencyChanged', handleCurrencyChange)
    return () => {
      cancelled = true
      window.removeEventListener('currencyChanged', handleCurrencyChange)
    }
  }, [])

  useEffect(() => {
  setMounted(true)
}, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const updateCounts = () => {
      setCartCount(getCartCount())
      setWishlistCount(getWishlistIds().length)
    }
    updateCounts()
    
    window.addEventListener('storage', updateCounts)
    window.addEventListener('cartUpdated', updateCounts)
    window.addEventListener('wishlistUpdated', updateCounts)
    
    return () => {
      window.removeEventListener('storage', updateCounts)
      window.removeEventListener('cartUpdated', updateCounts)
      window.removeEventListener('wishlistUpdated', updateCounts)
    }
  }, [])

  // ✅ تغيير العملة
  const handleCurrencyChange = (newCurrency: Currency) => {
    if (newCurrency === currency) {
      setCurrencyMenuOpen(false)
      return
    }

    // أغلق قائمة Radix أولاً حتى تستعيد الصفحة pointer-events قبل إعادة
    // تصيير جميع الأسعار المستمعة لحدث تغيير العملة.
    setCurrencyMenuOpen(false)
    localStorage.setItem('ink_currency', newCurrency)
    setCurrentCurrency(newCurrency)
    window.requestAnimationFrame(() => {
      window.dispatchEvent(
        new CustomEvent<Currency>('currencyChanged', { detail: newCurrency })
      )
    })
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`
      setSearchOpen(false)
    }
  }

  const storeNameEn =
    settings?.storeNameEn || settings?.store_name_en || 'INK STORE'

  // قبل الترطيب فقط، اعرض نسخة بسيطة. الإعدادات والأقسام تُعالَج بأمان
  // داخل الهيدر الكامل، فلا نُخفيه أثناء بطء الشبكة.
  if (!mounted) {
    return (
      <header className="sticky top-0 z-50 w-full bg-background py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/ink-mark.png"
                alt="INK STORE"
                width={48}
                height={60}
                sizes="48px"
                className="h-10 w-auto object-contain"
                loading="eager"
                fetchPriority="high"
              />
              <span className="font-display text-2xl font-bold tracking-tight">INK STORE</span>
            </Link>
          </div>
        </div>
      </header>
    )
  }

  return (
    <>
      <div className="cmyk-bar h-1" />
      {settings?.announcementActive && settings?.announcement && (
        <div className="bg-[#111111] px-4 py-2.5 text-center text-sm tracking-wide text-white">
          <p className="text-balance">{settings.announcement}</p>
        </div>
      )}

      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300',
          isScrolled
            ? 'border-b border-white/40 bg-white/80 py-2 shadow-[0_16px_40px_-24px_rgba(25,56,127,0.45)] backdrop-blur-xl'
            : 'border-b border-white/30 bg-white/65 py-3 shadow-[0_10px_30px_-24px_rgba(116,10,31,0.35)] backdrop-blur-xl md:py-4'
        )}
      >
        <div className="container mx-auto px-3 sm:px-4">
          <div className="flex items-center justify-between gap-1.5 sm:gap-3 lg:gap-4">
            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden shrink-0">
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl sm:h-10 sm:w-10">
                  <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span className="sr-only">فتح القائمة</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="flex w-[18rem] flex-col border-sidebar-border bg-sidebar p-0 sm:w-[20rem]"
              >
                <SheetTitle className="sr-only">القائمة الرئيسية</SheetTitle>

                {/* مساحة لزر الإغلاق X */}
                <div className="h-14 shrink-0 border-b border-sidebar-border" />

                {/* Account block */}
                <div className="border-b border-sidebar-border px-4 py-4">
                  {!user ? (
                    <div className="flex flex-col gap-2">
                      <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                        <Button className="w-full rounded-xl">تسجيل الدخول</Button>
                      </Link>
                      <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="outline" className="w-full rounded-xl">
                          إنشاء حساب
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <Link
                      href="/account"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-2xl bg-primary/8 p-3 ring-1 ring-primary/15 transition-colors hover:bg-primary/12"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{user.name}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </Link>
                  )}
                </div>

                {/* Nav links */}
                <nav className="flex-1 overflow-y-auto px-3 py-4">
                  <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-muted-foreground/80">
                    التصفح
                  </p>
                  <ul className="space-y-1">
                    {navLinks.map((link) => {
                      const isActive = pathname === link.href
                      return (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                              'relative flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                              isActive
                                ? 'bg-primary/12 text-primary shadow-[inset_0_0_0_1px_color-mix(in_oklch,var(--primary)_22%,transparent)]'
                                : 'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                            )}
                          >
                            {isActive && (
                              <span className="absolute inset-y-2 start-0 w-1 rounded-full bg-primary" />
                            )}
                            {link.label}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>

                  {categories.length > 0 && (
                    <>
                      <p className="mb-2 mt-5 px-3 text-[11px] font-semibold tracking-wider text-muted-foreground/80">
                        الأقسام
                      </p>
                      <ul className="space-y-1">
                        {categories.map((cat) => (
                          <li key={cat.id}>
                            <Link
                              href={`/shop?category=${cat.slug}`}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                            >
                              <span>{cat.name}</span>
                              {typeof cat.productCount === 'number' && (
                                <span className="text-xs text-muted-foreground/70">
                                  {cat.productCount}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {isAdmin && (
                    <div className="mt-5 border-t border-sidebar-border pt-4">
                      <Link
                        href="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center rounded-xl px-3 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
                      >
                        لوحة التحكم
                      </Link>
                    </div>
                  )}
                </nav>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <Link
              href="/"
              className="mx-1 flex min-w-0 max-w-[42%] items-center gap-1.5 sm:mx-0 sm:max-w-none sm:gap-2.5 lg:flex-none"
            >
              <Image
                src="/ink-mark.png"
                alt={storeNameEn}
                width={52}
                height={64}
                sizes="52px"
                className="h-9 w-auto shrink-0 object-contain sm:h-11"
                loading="eager"
                fetchPriority="high"
              />
              <span className="font-display truncate text-base font-bold tracking-tight sm:text-2xl">
                {storeNameEn}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative text-sm font-medium transition-colors hover:text-primary after:absolute after:-bottom-1 after:inset-x-0 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform hover:after:scale-x-100',
                    pathname === link.href
                      ? 'text-primary'
                      : 'text-foreground'
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                    <span className="absolute -bottom-1 right-0 left-0 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              ))}
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-1">
                    الأقسام
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  {categories.map((cat) => (
                    <DropdownMenuItem key={cat.id} asChild>
                      <Link href={`/shop?category=${cat.slug}`}>
                        {cat.name}
                        <span className="mr-auto text-muted-foreground text-xs">
                          ({cat.productCount})
                        </span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
              <DropdownMenu
                modal={false}
                open={currencyMenuOpen}
                onOpenChange={setCurrencyMenuOpen}
              >
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-9 gap-0.5 px-1.5 text-xs sm:h-9 sm:gap-1 sm:px-2.5"
                  >
                    <span className="sm:hidden">{currency === 'USD' ? '$' : 'ل.س'}</span>
                    <span className="hidden sm:inline">
                      {currency === 'USD' ? 'USD $' : 'SYP ل.س'}
                    </span>
                    <ChevronDown className="h-3 w-3 opacity-70" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onSelect={() => handleCurrencyChange('USD')}>
                    USD $ (دولار)
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => handleCurrencyChange('SYP')}>
                    SYP ل.س (ليرة سورية)
                  </DropdownMenuItem>
                  {currency === 'SYP' && formattedExchangeRate && (
                    <div className="px-2 py-1 text-xs text-muted-foreground border-t">
                      سعر الصرف: {formattedExchangeRate}
                    </div>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Search */}
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 sm:h-10 sm:w-10"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <Search className="h-5 w-5" />
                <span className="sr-only">بحث</span>
              </Button>

              {/* Wishlist — hidden on mobile (available in bottom nav) */}
              <Link href="/wishlist" className="hidden sm:block">
                <Button variant="ghost" size="icon" className="relative h-9 w-9 sm:h-10 sm:w-10">
                  <Heart className="h-5 w-5" />
                  {wishlistCount > 0 && (
                    <Badge className="absolute -top-1 -left-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                      {wishlistCount > 9 ? '9+' : wishlistCount}
                    </Badge>
                  )}
                  <span className="sr-only">المفضلة</span>
                </Button>
              </Link>

              {/* Cart — hidden on mobile (available in bottom nav) */}
              <Link href="/cart" className="hidden sm:block">
                <Button variant="ghost" size="icon" className="relative h-9 w-9 sm:h-10 sm:w-10">
                  <ShoppingBag className="h-5 w-5" />
                  {cartCount > 0 && (
                    <Badge className="absolute -top-1 -left-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                      {cartCount > 9 ? '9+' : cartCount}
                    </Badge>
                  )}
                  <span className="sr-only">السلة</span>
                </Button>
              </Link>

              {/* Admin - Only show for admin users */}
              {isAdmin && (
                <Link href="/admin" className="hidden sm:block">
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                    <span className="sr-only">لوحة التحكم</span>
                  </Button>
                </Link>
              )}
            </div>
          </div>

          {/* Search Bar */}
          {searchOpen && (
            <div className="mt-4 animate-slide-up">
              <form onSubmit={handleSearch} className="flex gap-2">
                <Input
                  type="search"
                  placeholder="ابحثي عن توزيعات أو دفتر..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                  autoFocus
                />
                <Button type="submit">بحث</Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setSearchOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </form>
            </div>
          )}
        </div>
      </header>
    </>
  )
}