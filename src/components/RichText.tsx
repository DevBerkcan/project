import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router'
import { INLINE_LINK } from '../lib/inlineLinks'

const linkClass = 'text-brand-primary underline underline-offset-4 decoration-1 hover:text-brand-secondary transition-colors'

/** Renders a content string and turns `[Linktext](/pfad)` into router links. */
export default function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(INLINE_LINK)) {
    const index = match.index ?? 0
    if (index > last) parts.push(text.slice(last, index))
    parts.push(<Link key={index} to={match[2]} className={linkClass}>{match[1]}</Link>)
    last = index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <Fragment>{parts}</Fragment>
}
