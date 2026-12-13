// Rasterizes the Open Graph graphics, derives the root icons from the official logo
// files in public/logo and renders one preview image per blog post.
//
//   npm run build && node scripts/generate-social-images.mjs
//
// The blog images are committed to public/og/blog so the deployment build does not
// depend on fonts being installed on the build machine. A test fails when a post has
// no image, which is the reminder to run this script.
import sharp from 'sharp'
import { copyFile, mkdir, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const publicDir = join(root, 'public')
const logoDir = join(publicDir, 'logo')
const ssrEntry = join(root, 'dist-ssr', 'entry-server.js')

await sharp(join(publicDir, 'og-default.svg')).png({ compressionLevel: 9 }).toFile(join(publicDir, 'og-default.png'))

for (const [from, to] of [
  ['apple-touch-icon.png', 'apple-touch-icon.png'],
  ['favicon-32.png', 'favicon-32.png'],
  ['favicon-512.png', 'icon-512.png'],
  ['favicon.ico', 'favicon.ico'],
]) {
  await copyFile(join(logoDir, from), join(publicDir, to))
}
await sharp(join(logoDir, 'favicon-512.png')).resize(192, 192).png().toFile(join(publicDir, 'icon-192.png'))

if (!existsSync(ssrEntry)) {
  console.error('dist-ssr/entry-server.js fehlt: zuerst `npm run build` ausführen.')
  process.exit(1)
}
const { blogPosts, blogImagePath } = await import(pathToFileURL(ssrEntry).href)

const COLORS = { background: '#010A30', foreground: '#F0EFF4', accent: '#D7FF3F', muted: 'rgba(240, 239, 244, 0.62)', rule: 'rgba(240, 239, 244, 0.16)' }

const logoSvg = await readFile(join(logoDir, 'gentle-group-studios-vector.svg'), 'utf8')
const logoViewBox = logoSvg.match(/viewBox="([^"]+)"/)[1]
const logoInner = logoSvg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>[\s\S]*?<\/title>/, '')

const escapeXml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Greedy word wrap; returns null when the text needs more than maxLines. */
function wrap(text, maxChars, maxLines) {
  const lines = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    const candidate = line ? `${line} ${word}` : word
    if (candidate.length <= maxChars || !line) line = candidate
    else {
      lines.push(line)
      line = word
    }
  }
  if (line) lines.push(line)
  return lines.length <= maxLines ? lines : null
}

function titleLayout(title) {
  // Arial Bold averages ~0.56 em per character in German headlines.
  for (const [size, maxLines] of [[66, 3], [58, 3], [50, 4], [44, 4]]) {
    const lines = wrap(title, Math.floor(1040 / (size * 0.56)), maxLines)
    if (lines) return { size, lines }
  }
  return { size: 40, lines: wrap(title, 46, 99).slice(0, 4) }
}

function postSvg(post) {
  const { size, lines } = titleLayout(post.title)
  const lineHeight = Math.round(size * 1.12)
  // Center the block between the logo (ends at y=147) and the footer rule (y=520).
  const blockHeight = (lines.length - 1) * lineHeight + size
  const titleTop = Math.round(184 + (300 - blockHeight) / 2 + size * 0.8)
  const titleText = lines
    .map((line, index) => `<tspan x="80" y="${titleTop + index * lineHeight}">${escapeXml(line)}</tspan>`)
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${COLORS.background}"/>
  <svg x="80" y="56" width="130" height="91" viewBox="${logoViewBox}">${logoInner}</svg>
  <text x="1120" y="108" text-anchor="end" fill="${COLORS.accent}" font-family="Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="3">${escapeXml(post.category.toUpperCase())}</text>
  <text fill="${COLORS.foreground}" font-family="Arial, sans-serif" font-size="${size}" font-weight="700">${titleText}</text>
  <rect x="80" y="520" width="1040" height="1" fill="${COLORS.rule}"/>
  <text x="80" y="566" fill="${COLORS.muted}" font-family="Arial, sans-serif" font-size="24">Fachartikel · Gentle Group Studios</text>
  <text x="1120" y="566" text-anchor="end" fill="${COLORS.muted}" font-family="Arial, sans-serif" font-size="24">gentlegroup.de/blog</text>
</svg>`
}

await mkdir(join(publicDir, 'og', 'blog'), { recursive: true })
for (const post of blogPosts) {
  const target = join(publicDir, ...blogImagePath(post.slug).split('/').filter(Boolean))
  await sharp(Buffer.from(postSvg(post))).png({ compressionLevel: 9 }).toFile(target)
}

console.log(`Generated og-default.png, icons and ${blogPosts.length} blog preview images`)
