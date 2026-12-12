import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'

export { getStaticRoutes, getIndexableRoutes, getPageMeta, getNotFoundMeta, buildSitemapXml } from './lib/pageSeo'
export { siteConfig } from './lib/siteConfig'
export { buildLlmsTxt, buildLlmsFullTxt } from './lib/llmsTxt'
export { blogImagePath } from './lib/pageSeo'
export { blogPosts } from './data/blog'

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}
