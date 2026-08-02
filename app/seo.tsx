import { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'

interface PageSEOProps {
  title: string
  description?: string
  image?: string
  path?: string
  [key: string]: unknown
}

export function genPageMetadata({
  title,
  description,
  image,
  path,
  ...rest
}: PageSEOProps): Metadata {
  const siteUrl = siteMetadata.siteUrl
  const resolvedImage = image || siteMetadata.socialBanner
  const imageUrl = resolvedImage.startsWith('http') ? resolvedImage : `${siteUrl}${resolvedImage}`
  const ogUrl = path ? `${siteUrl}${path}` : siteUrl

  return {
    title,
    description: description || siteMetadata.description,
    openGraph: {
      title: `${title} | ${siteMetadata.title}`,
      description: description || siteMetadata.description,
      url: ogUrl,
      siteName: siteMetadata.title,
      images: [{ url: imageUrl, width: 1200, height: 630 }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      title: `${title} | ${siteMetadata.title}`,
      card: 'summary_large_image',
      images: [imageUrl],
      site: '@0xTrisec',
      creator: '@0xTrisec',
    },
    ...rest,
  }
}
