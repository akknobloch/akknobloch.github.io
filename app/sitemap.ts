import type { MetadataRoute } from 'next'
import { projects } from './data/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/web-design/', '/work/', ...projects.map(project => `/work/${project.id}/`)]
  return paths.map(path => ({ url: `https://aknobloch.com${path}` }))
}
