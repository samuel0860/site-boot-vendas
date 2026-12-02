// Gera sitemap.xml e robots.txt em dist/ usando VITE_SITE_URL (rode depois do build).
import { writeFileSync } from 'node:fs'
const url = (process.env.VITE_SITE_URL || 'https://TODO-dominio-do-site.com.br').replace(/\/$/, '')
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc></url>\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /obrigado\n\nSitemap: ${url}/sitemap.xml\n`)
console.log('sitemap.xml e robots.txt gerados para', url)
