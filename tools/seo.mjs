// Dopo `vite-ssg build`: genera dist/robots.txt e dist/sitemap.xml dalle pagine prerenderizzate.
//
// - Entrano nella sitemap solo le pagine con URL canonico e senza `noindex`
//   (404, strumenti e demo restano fuori).
// - Gli alternate hreflang di ogni pagina vengono letti dalla pagina stessa, così
//   sitemap e <head> non possono divergere.
// - Con NOINDEX=true (copia beta) robots.txt vieta la scansione e non c'è sitemap.
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist', import.meta.url))

if (process.env.NOINDEX === 'true') {
  writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nDisallow: /\n')
  rmSync(join(dist, 'sitemap.xml'), { force: true })
  console.log('[seo] NOINDEX: robots.txt con Disallow, nessuna sitemap')
  process.exit(0)
}

const pagesOf = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name)
    if (e.isDirectory()) return pagesOf(p)
    return e.name === 'index.html' ? [p] : []
  })

const attr = (tag, name) => new RegExp(`${name}="([^"]*)"`).exec(tag)?.[1]
const links = (html, rel) => [...html.matchAll(/<link\b[^>]*>/g)].map((m) => m[0]).filter((t) => attr(t, 'rel') === rel)
const escapeXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const entries = []
for (const file of pagesOf(dist).sort()) {
  const html = readFileSync(file, 'utf8')
  const robots = /<meta\b[^>]*name="robots"[^>]*>/.exec(html)?.[0]
  if (robots && /noindex/i.test(robots)) continue
  const canonical = links(html, 'canonical')[0]
  if (!canonical) continue // pagine statiche senza <head> localizzato
  const alternates = links(html, 'alternate')
    .filter((t) => attr(t, 'hreflang'))
    .map((t) => ({ lang: attr(t, 'hreflang'), href: attr(t, 'href') }))
  entries.push({ loc: attr(canonical, 'href'), alternates, file: relative(dist, file) })
}
if (!entries.length) throw new Error('[seo] nessuna pagina indicizzabile trovata in dist/')

const origin = new URL(entries[0].loc).origin
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...entries.map((e) =>
    [
      '  <url>',
      `    <loc>${escapeXml(e.loc)}</loc>`,
      ...e.alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${escapeXml(a.href)}"/>`),
      '  </url>',
    ].join('\n'),
  ),
  '</urlset>',
  '',
].join('\n')

writeFileSync(join(dist, 'sitemap.xml'), xml)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`)
console.log(`[seo] sitemap.xml: ${entries.length} URL; robots.txt scritto`)
