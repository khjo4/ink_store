/** Starter departments, in storefront order. */

export const STARTER_CATEGORIES = [
  {
    slug: 'wedding-engagement',
    name: 'توزيعات أعراس وخطوبة',
    nameEn: 'Wedding and Engagement Favours',
    description: 'توزيعات تُطبع للأعراس وحفلات الخطوبة، بالاسم والتاريخ الذي تختارينه.',
    descriptionEn: 'Favours printed for weddings and engagements, with the name and date you choose.',
    icon: 'gem',
    image: '/placeholder.svg',
  },
  {
    slug: 'newborn-welcome',
    name: 'توزيعات مواليد واستقبال',
    nameEn: 'Newborn and Welcome Favours',
    description: 'توزيعات استقبال المولود، بالاسم والألوان التي تناسب العائلة.',
    descriptionEn: 'Welcome favours for a new baby, printed with the name and colours you pick.',
    icon: 'baby',
    image: '/placeholder.svg',
  },
  {
    slug: 'kids-parties',
    name: 'توزيعات أعياد ميلاد وحفلات أطفال',
    nameEn: 'Birthday and Children Party Favours',
    description: 'توزيعات أعياد الميلاد وحفلات الأطفال، بتصميم يناسب عمر الصغيرة أو الصغير.',
    descriptionEn: 'Birthday and children-party favours, designed around the age you are celebrating.',
    icon: 'cake',
    image: '/placeholder.svg',
  },
  {
    slug: 'graduation',
    name: 'توزيعات تخرّج',
    nameEn: 'Graduation Favours',
    description: 'توزيعات التخرّج بالاسم والعبارة التي تحبين إهداءها.',
    descriptionEn: 'Graduation favours printed with the name and message you want to give.',
    icon: 'graduation-cap',
    image: '/placeholder.svg',
  },
  {
    slug: 'ramadan-eid',
    name: 'توزيعات رمضان والعيد',
    nameEn: 'Ramadan and Eid Favours',
    description: 'توزيعات رمضان والعيد، بألوان وعبارة تناسب الضيافة.',
    descriptionEn: 'Ramadan and Eid favours, with colours and wording suited to the occasion.',
    icon: 'moon',
    image: '/placeholder.svg',
  },
  {
    slug: 'custom-notebooks',
    name: 'دفاتر مخصّصة',
    nameEn: 'Custom Notebooks',
    description: 'دفاتر تُطبع حسب طلبك: الغلاف، الاسم، والتصميم الداخلي.',
    descriptionEn: 'Notebooks printed to order, including the cover, name, and inside layout.',
    icon: 'notebook',
    image: '/placeholder.svg',
  },
  {
    slug: 'printed-books',
    name: 'كتب ومذكّرات مطبوعة',
    nameEn: 'Printed Books and Journals',
    description: 'كتب ومذكّرات تُجهَّز وتُطبع حسب النص والتصميم الذي ترسلينه.',
    descriptionEn: 'Books and journals prepared and printed from the text and design you send.',
    icon: 'book-open',
    image: '/placeholder.svg',
  },
  {
    slug: 'stickers-cards-invitations',
    name: 'ستيكرات وبطاقات ودعوات',
    nameEn: 'Stickers, Cards, and Invitations',
    description: 'ستيكرات وبطاقات ودعوات مطبوعة بتفاصيل المناسبة.',
    descriptionEn: 'Stickers, cards, and invitations printed with the details of your occasion.',
    icon: 'mail',
    image: '/placeholder.svg',
  },
] as const

export type StarterCategory = (typeof STARTER_CATEGORIES)[number]

export function categoryLabel(slug: string): string {
  return STARTER_CATEGORIES.find((category) => category.slug === slug)?.name || slug
}

/** Starter categories keep their defined order. Anything else sorts after them. */
export function categorySortIndex(slug: string): number {
  const index = STARTER_CATEGORIES.findIndex((category) => category.slug === slug)
  return index === -1 ? STARTER_CATEGORIES.length : index
}
