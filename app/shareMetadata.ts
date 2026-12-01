import type { Metadata } from 'next'

export function shareMetadata(path: string, title: string, description: string, imageName: string, alt: string): Metadata {
  const canonical = new URL(path, 'https://aknobloch.com').href
  const origin = process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== 'main'
    ? process.env.CF_PAGES_URL
    : undefined
  const url = new URL(path, origin || canonical).href
  const image = { url: new URL(`/share/${imageName}.jpg`, url).href, width: 1200, height: 630, alt }

  return {
    title, description,
    alternates: { canonical },
    openGraph: { title, description, url, siteName: 'Austin Knobloch', type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
