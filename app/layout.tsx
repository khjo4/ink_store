import type { Metadata, Viewport } from 'next'
import { Cairo, Geist_Mono, Noto_Kufi_Arabic } from 'next/font/google'
import { Toaster } from 'sonner'
import { MobileNav } from '@/components/layout/mobile-nav'
import { BRAND_NAME_AR, BRAND_NAME_EN, LOGO_FULL } from '@/lib/brand'
import './globals.css'

const siteTitle = `${BRAND_NAME_AR} | ${BRAND_NAME_EN} - توزيعات المناسبات ودفاتر حسب الطلب`
const siteDescription =
  'متجر إنك ستور لتوزيعات الحفلات والمناسبات، ودفاتر وكتب تُطبع بتصميم يخصّ طلبك. شحن داخل سوريا.'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

const kufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  weight: ['500', '600', '700'],
  variable: '--font-kufi',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3002'),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    'توزيعات',
    'توزيعات مناسبات',
    'دفاتر حسب الطلب',
    'كتب مطبوعة',
    'حفلات',
    'INK STORE',
    'سوريا',
  ],
  authors: [{ name: BRAND_NAME_EN }],
  creator: BRAND_NAME_EN,
  publisher: BRAND_NAME_EN,
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SY',
    siteName: `${BRAND_NAME_AR} | ${BRAND_NAME_EN}`,
    title: siteTitle,
    description: siteDescription,
    images: [{ url: LOGO_FULL, alt: BRAND_NAME_EN }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND_NAME_AR} | ${BRAND_NAME_EN}`,
    description: 'توزيعات للمناسبات والحفلات، ودفاتر وكتب حسب الطلب',
    images: [LOGO_FULL],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8F9FB' },
    { media: '(prefers-color-scheme: dark)', color: '#121825' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${kufi.variable} ${geistMono.variable}`}>
      <body className={`${cairo.className} font-sans antialiased min-h-screen pb-20 md:pb-0`}>
        {children}
        <MobileNav />
        <Toaster
          position="top-center"
          richColors
          closeButton
          toastOptions={{
            style: {
              direction: 'rtl',
              borderRadius: '1rem',
            },
          }}
        />
      </body>
    </html>
  )
}