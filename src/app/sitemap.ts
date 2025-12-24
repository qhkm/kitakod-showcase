import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://superutils.app',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://superutils.app/launch',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: 'https://superutils.app/prelaunch',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: 'https://superutils.app/waitlist',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: 'https://superutils.app/blog/product-hunt-launch',
      lastModified: new Date('2024-12-23'),
      changeFrequency: 'never',
      priority: 0.6,
    },
    {
      url: 'https://superutils.app/privacy',
      lastModified: new Date('2024-12-23'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://superutils.app/terms',
      lastModified: new Date('2024-12-23'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
