'use client'

import { useEffect, useState } from 'react'
import Image, { type ImageProps } from 'next/image'
import { canOptimizeImage } from '@/lib/image'

type StoreImageProps = Omit<ImageProps, 'src' | 'alt' | 'onError' | 'unoptimized'> & {
  src?: string | null
  alt: string
  /** Shown when `src` is empty or the file itself cannot be loaded. */
  fallbackSrc?: string
  unoptimized?: boolean
}

/**
 * next/image with a safe fallback.
 * If the server optimizer cannot fetch a file, the browser loads the original
 * URL instead, so a product photo still appears.
 */
export function StoreImage({
  src,
  alt,
  fallbackSrc,
  unoptimized,
  ...rest
}: StoreImageProps) {
  const cleaned = src?.trim() || ''
  const fallback = fallbackSrc?.trim() || ''
  const [current, setCurrent] = useState(cleaned || fallback)
  const [bypassOptimizer, setBypassOptimizer] = useState(false)

  useEffect(() => {
    setCurrent(cleaned || fallback)
    setBypassOptimizer(false)
  }, [cleaned, fallback])

  if (!current) return null

  const optimize = unoptimized !== true && !bypassOptimizer && canOptimizeImage(current)

  return (
    <Image
      {...rest}
      src={current}
      alt={alt}
      unoptimized={!optimize}
      onError={() => {
        if (!bypassOptimizer && canOptimizeImage(current)) {
          setBypassOptimizer(true)
          return
        }
        if (fallback && current !== fallback) {
          setBypassOptimizer(false)
          setCurrent(fallback)
        }
      }}
    />
  )
}
