// Reports new and changed pages of the live site to IndexNow (Bing, Yandex, Seznam, Naver).
//
//   node scripts/indexnow.mjs [--state .indexnow/state.json] [--all] [--dry-run]
//
// Runs after each production deployment (.github/workflows/indexnow.yml). It reads the live
// sitemap, fingerprints every page and compares with the state of the previous run, so
// unchanged pages are not reported again. The state is written only after a successful submit.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { INDEXNOW_ENDPOINT, INDEXNOW_KEY, changedUrls, indexNowPayload, pageFingerprint, parseSitemap } from './indexnow-lib.mjs'

const SITE_URL = 'https://www.gentlegroup.de'

const args = process.argv.slice(2)
const option = (name) => {
  const index = args.indexOf(name)
  return index === -1 ? undefined : args[index + 1]
}
const statePath = option('--state') ?? '.indexnow/state.json'
const submitAll = args.includes('--all')
const dryRun = args.includes('--dry-run')

async function fetchText(url) {
  const response = await fetch(url, { headers: { 'User-Agent': 'gentlegroup-indexnow' }, redirect: 'manual' })
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`)
  return response.text()
}

// IndexNow rejects submissions whose key file is not reachable on the host.
const keyFile = await fetchText(`${SITE_URL}/${INDEXNOW_KEY}.txt`).then((text) => text.trim(), (error) => error.message)
if (keyFile !== INDEXNOW_KEY) {
  if (!dryRun) throw new Error(`The live key file is missing or wrong: ${keyFile}`)
  console.warn(`Key file not live yet (${keyFile}); continuing because of --dry-run.`)
}

const urls = parseSitemap(await fetchText(`${SITE_URL}/sitemap.xml`))
if (urls.length === 0) throw new Error('The live sitemap lists no URLs.')

const current = {}
for (const url of urls) current[url] = pageFingerprint(await fetchText(url))

const previous = !submitAll && existsSync(statePath) ? JSON.parse(readFileSync(statePath, 'utf8')) : {}
const toSubmit = changedUrls(previous, current)

console.log(`${urls.length} URLs in the sitemap, ${toSubmit.length} to report${existsSync(statePath) ? '' : ' (no previous state)'}.`)
for (const url of toSubmit) console.log(`  ${url}`)

if (toSubmit.length > 0 && !dryRun) {
  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(indexNowPayload(SITE_URL, toSubmit)),
  })
  // 200 = accepted, 202 = accepted while the key is still being verified.
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`IndexNow answered HTTP ${response.status}: ${await response.text()}`)
  }
  console.log(`IndexNow accepted the submission (HTTP ${response.status}).`)
}

if (!dryRun) {
  mkdirSync(dirname(statePath), { recursive: true })
  writeFileSync(statePath, `${JSON.stringify(current, null, 2)}\n`)
}
