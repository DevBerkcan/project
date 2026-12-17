import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const root = process.cwd()
const css = readFileSync(`${root}/src/index.css`, 'utf8')
// tailwind.config.js is CommonJS inside an ESM package, so it is checked as text.
const tailwindConfig = readFileSync(`${root}/tailwind.config.js`, 'utf8')

const tokens = ['primary', 'secondary', 'secondary-dark', 'dark', 'light']

function cssVar(name: string): string {
  const match = css.match(new RegExp(`--${name}:\\s*([^;]+);`))
  if (!match) throw new Error(`missing --${name}`)
  return match[1].trim()
}

describe('brand colour tokens', () => {
  it('uses the colours from AGENTS.md', () => {
    expect(cssVar('color-brand-primary')).toBe('#01ffa9')
    expect(cssVar('color-brand-secondary')).toBe('#a97aff')
    expect(cssVar('color-brand-dark')).toBe('#010a30')
    expect(cssVar('color-brand-light')).toBe('#f0eff4')
  })

  it('keeps the RGB channel variables in sync with the hex values', () => {
    for (const token of tokens) {
      const hex = cssVar(`color-brand-${token}`)
      const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16)).join(' ')
      expect(cssVar(`color-brand-${token}-rgb`), token).toBe(channels)
    }
  })

  // Plain var() colours get no opacity variants: `text-brand-light/60` would generate no CSS at all.
  it('lets Tailwind apply opacity modifiers to every brand colour', () => {
    for (const token of tokens) {
      const key = token.includes('-') ? `"${token}"` : token
      expect(tailwindConfig, token).toContain(`${key}: "rgb(var(--color-brand-${token}-rgb) / <alpha-value>)"`)
    }
  })
})
