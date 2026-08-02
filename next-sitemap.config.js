/** @type {import('next-sitemap').Config} */
const config = {
  siteUrl: 'https://0xtrisec.com',
  generateRobotsTxt: true,
  outDir: './out',
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/_next/', '/api/', '/static/'],
      },
    ],
    sitemap: 'https://0xtrisec.com/sitemap.xml',
  },
  changefreq: 'weekly',
  priority: 0.7,
  exclude: [
    '/404',
    '/500',
    // Tag pages with zero published posts — exclude from sitemap to avoid
    // indexing empty/404 routes. These are the REQUIRED_TAGS in lib/taxonomy.ts
    // that no current blog post uses.
    '/tags/ai',
    '/tags/ai-security',
    '/tags/blue-team',
    '/tags/linux',
    '/tags/malware',
    '/tags/network-security',
    '/tags/reverse-engineering',
    '/tags/web-security',
  ],
  additionalPaths: async (config) => [
    {
      loc: 'https://0xtrisec.com',
      changefreq: 'daily',
      priority: 1.0,
    },
    {
      loc: 'https://0xtrisec.com/blog',
      changefreq: 'daily',
      priority: 0.9,
    },
    {
      loc: 'https://0xtrisec.com/projects',
      priority: 0.8,
    },
    {
      loc: 'https://0xtrisec.com/about',
      priority: 0.8,
    },
    {
      loc: 'https://0xtrisec.com/tags',
      priority: 0.7,
    },
  ],
}

module.exports = config
