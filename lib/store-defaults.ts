/** Values inserted when the settings row (id = 1) does not exist yet. */

export const defaultSettingsInput = {
  storeName: 'إنك ستور',
  storeNameEn: 'INK STORE',
  currency: 'USD' as const,
  exchangeRate: 14500,
  freeShippingThreshold: 75,
  shippingCost: 5,
  contactEmail: 'hello@inkstore.local',
  contactPhone: '',
  whatsappNumber: null as string | null,
  instagramUrl: null as string | null,
  facebookUrl: null as string | null,
  whatsappUrl: null as string | null,
  heroTitle: 'توزيعات لمناسبتك، ودفاتر تُطبع لك',
  heroSubtitle:
    'نجهّز توزيعات الحفلات والأعراس، ونطبع دفاتر وكتباً بتصميم يخصّ طلبك.',
  announcement: 'طباعة حسب الطلب لتوزيعات المناسبات والدفاتر والكتب',
  announcementActive: true,
}
