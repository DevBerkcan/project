// Pure helpers for scripts/indexnow.mjs, kept separate so they can be unit-tested.
import { createHash } from 'node:crypto'

/** Public IndexNow key. It must also be served as /<key>.txt (see public/). */
export const INDEXNOW_KEY = 'b12d459f80dac80c4012b0adad8dfc8d'

export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'

/** Every <loc> of an XML sitemap. */
export function parseSitemap(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(([, url]) => url)
}

/**
 * Fingerprint of what a search engine indexes on a page: title, meta description and the
 * <main> element. Asset hashes and the footer change with every build, so they are left out.
 */
export function pageFingerprint(html) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''
  const main = html.match(/<main[\s>][\s\S]*<\/main>/)?.[0] ?? html
  return createHash('sha256').update(`${title}\n${description}\n${main}`).digest('hex')
}

/**
 * URLs to report: new or changed pages, plus pages that left the sitemap (so the engine
 * re-crawls them and sees the redirect or 404). Without a previous state everything is new.
 */
export function changedUrls(previous, current) {
  const changed = Object.entries(current)
    .filter(([url, hash]) => previous[url] !== hash)
    .map(([url]) => url)
  const removed = Object.keys(previous).filter((url) => !(url in current))
  return [...changed, ...removed]
}

/** Request body for the IndexNow API (max. 10,000 URLs per request). */
export function indexNowPayload(siteUrl, urls, key = INDEXNOW_KEY) {
  const { host, origin } = new URL(siteUrl)
  return { host, key, keyLocation: `${origin}/${key}.txt`, urlList: urls }
}
