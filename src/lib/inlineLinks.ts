// Content strings may contain internal links as `[Linktext](/pfad)`. Only root-relative
// paths count, so the prerender link check covers every target.
export const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g

/** Paths linked inline in the given texts, used to avoid repeating the same link in lists. */
export function inlineLinkTargets(texts: string[]): Set<string> {
  return new Set(texts.flatMap((text) => [...text.matchAll(INLINE_LINK)].map((match) => match[2])))
}
