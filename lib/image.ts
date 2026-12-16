/**
 * Which image URLs the Next.js optimizer on the Hostinger server may resize.
 * UploadThing file URLs (utfs.io / *.ufs.sh) are immutable, so optimized
 * copies can be cached for a long time. Placeholders and unknown hosts are
 * left to the browser so a bad URL cannot break the image optimizer.
 */

const OPTIMIZABLE_HOST_SUFFIXES = [
  'uploadthing.com',
  'utfs.io',
  'ufs.sh',
  'vercel.app',
]

export function canOptimizeImage(src: string): boolean {
  const value = src.trim()
  if (!value || value.startsWith('data:')) return false

  // Protocol-relative URLs start with "//" and are remote, not local files.
  if (value.startsWith('/') && !value.startsWith('//')) {
    const path = value.split('?')[0]?.toLowerCase() ?? ''
    // SVGs are served as-is. Sharp does not need to rasterize icons.
    return !path.endsWith('.svg')
  }

  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return false
    const host = url.hostname.toLowerCase()
    // placehold.co builds a new picture per label. Skip the optimizer so the
    // store does not depend on that service while resizing real photos.
    if (host === 'placehold.co' || host === 'localhost' || host === '127.0.0.1') {
      return false
    }
    return OPTIMIZABLE_HOST_SUFFIXES.some(
      (suffix) => host === suffix || host.endsWith(`.${suffix}`)
    )
  } catch {
    return false
  }
}

/** Beige/gold placeholder used when a product has no photo yet. */
export function productPlaceholder(
  name: string,
  width = 400,
  height = 500
): string {
  const label = encodeURIComponent((name || 'SEDRA').trim().slice(0, 10) || 'SEDRA')
  return `https://placehold.co/${width}x${height}/f5f0eb/d4a574?text=${label}`
}
