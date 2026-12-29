import { MetadataRoute } from 'next'
import { allProjects } from '@/src/data/projects'

const baseUrl = 'https://abil-portofolio-six.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    '',             // Home
    '/projects',
    '/experience',
    '/certificates',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }))

  const projectRoutes: MetadataRoute.Sitemap = allProjects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: project.featured ? 0.7 : 0.6,
  }))

  return [...staticRoutes, ...projectRoutes]
}
