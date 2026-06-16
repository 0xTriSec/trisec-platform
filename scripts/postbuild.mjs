import rss from './rss.mjs'
import { copyFileSync, existsSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

async function postbuild() {
  await rss()

  // Run next-sitemap to generate sitemap.xml and robots.txt for GitHub Pages
  const { default: nextSitemap } = await import('next-sitemap').catch(() => {
    console.warn('next-sitemap not installed, skipping sitemap generation')
    return { default: null }
  })
  if (nextSitemap) {
    await nextSitemap({
      outDir: './out',
      cwd: process.cwd(),
    })
    console.log('next-sitemap: sitemap.xml and robots.txt generated')
  }

  // Copy _headers file to out directory for Cloudflare Pages / GitHub Pages
  const src = join(__dirname, '..', 'public', '_headers')
  const dst = join(__dirname, '..', 'out', '_headers')
  if (existsSync(src)) {
    mkdirSync(join(__dirname, '..', 'out'), { recursive: true })
    copyFileSync(src, dst)
  }
}

postbuild()
