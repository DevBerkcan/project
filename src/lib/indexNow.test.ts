import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
// @ts-expect-error plain ESM script without type declarations
import { INDEXNOW_KEY, changedUrls, indexNowPayload, pageFingerprint, parseSitemap } from '../../scripts/indexnow-lib.mjs'
import { siteConfig } from './siteConfig'

const page = (main: string, asset = 'index-A.js') =>
  `<html><head><title>T</title><meta name="description" content="D" /><script src="/assets/${asset}"></script></head><body><main id="main">${main}</main><footer>© 2026</footer></body></html>`

describe('IndexNow', () => {
  it('serves the key file from public/ with exactly the key', () => {
    expect(INDEXNOW_KEY).toMatch(/^[a-f0-9]{32}$/)
    expect(readFileSync(`${process.cwd()}/public/${INDEXNOW_KEY}.txt`, 'utf8').trim()).toBe(INDEXNOW_KEY)
  })

  it('ignores build-only changes but detects content changes', () => {
    expect(pageFingerprint(page('Inhalt', 'index-A.js'))).toBe(pageFingerprint(page('Inhalt', 'index-B.js')))
    expect(pageFingerprint(page('Inhalt'))).not.toBe(pageFingerprint(page('Neuer Inhalt')))
  })

  it('reports new, changed and removed URLs only', () => {
    const previous = { '/a': '1', '/b': '2', '/alt': '3' }
    const current = { '/a': '1', '/b': '9', '/neu': '4' }
    expect(changedUrls(previous, current)).toEqual(['/b', '/neu', '/alt'])
    expect(changedUrls({}, current)).toEqual(['/a', '/b', '/neu'])
  })

  it('builds the request for the canonical host', () => {
    const urls = parseSitemap('<urlset><url><loc>https://www.gentlegroup.de/</loc></url><url><loc>https://www.gentlegroup.de/blog</loc></url></urlset>')
    expect(urls).toEqual(['https://www.gentlegroup.de/', 'https://www.gentlegroup.de/blog'])
    expect(indexNowPayload(siteConfig.url, urls)).toEqual({
      host: 'www.gentlegroup.de',
      key: INDEXNOW_KEY,
      keyLocation: `https://www.gentlegroup.de/${INDEXNOW_KEY}.txt`,
      urlList: urls,
    })
  })
})
