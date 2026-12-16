/** Starter departments for party favours and made-to-order print. */

export const STARTER_CATEGORIES = [
  {
    slug: 'party-favours',
    name: 'توزيعات المناسبات',
    nameEn: 'Party Favours',
    image: '/placeholder.svg',
  },
  {
    slug: 'wedding-favours',
    name: 'توزيعات الأعراس',
    nameEn: 'Wedding Favours',
    image: '/placeholder.svg',
  },
  {
    slug: 'birthday-favours',
    name: 'توزيعات أعياد الميلاد',
    nameEn: 'Birthday Favours',
    image: '/placeholder.svg',
  },
  {
    slug: 'custom-notebooks',
    name: 'دفاتر حسب الطلب',
    nameEn: 'Custom Notebooks',
    image: '/placeholder.svg',
  },
  {
    slug: 'custom-books',
    name: 'كتب مطبوعة',
    nameEn: 'Custom Books',
    image: '/placeholder.svg',
  },
  {
    slug: 'printed-gifts',
    name: 'هدايا مطبوعة',
    nameEn: 'Printed Gifts',
    image: '/placeholder.svg',
  },
] as const

export type StarterCategory = (typeof STARTER_CATEGORIES)[number]

export function categoryLabel(slug: string): string {
  return STARTER_CATEGORIES.find((category) => category.slug === slug)?.name || slug
}
