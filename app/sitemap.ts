import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/web-design/']
  return paths.map(path => ({ url: `https://aknobloch.com${path}` }))
}
