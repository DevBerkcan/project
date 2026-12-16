import { useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router'
import Lenis from 'lenis'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectStartPage from './pages/ProjectStartPage'
import LegalPage from './pages/LegalPage'
import RegionPage from './pages/RegionPage'
import ServicesIndexPage from './pages/ServicesIndexPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import BlogIndexPage from './pages/BlogIndexPage'
import BlogPostPage from './pages/BlogPostPage'
import GentleSuiteIndexPage from './pages/GentleSuiteIndexPage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import IndustryPage from './pages/IndustryPage'
import LocationPage from './pages/LocationPage'
import WebsiteCheckPage from './pages/WebsiteCheckPage'
import NotFoundPage from './pages/NotFoundPage'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import { setLenis, scrollToHash, scrollToTop } from './lib/scroll'
import Seo from './components/Seo'
import { watchConsent } from './lib/consent'
import { watchContactClicks } from './lib/analytics'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    // Links like /kontakt#erstgespraech land on their section, other navigations start at the top.
    if (hash && scrollToHash(hash)) return
    scrollToTop(true)
  }, [pathname, hash])
  return null
}

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 })
    setLenis(lenis)
    let raf: number
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  useEffect(() => watchConsent(), [])
  useEffect(() => watchContactClicks(), [])

  return (
    <>
      <a href="#main" className="skip-link">Zum Inhalt springen</a>
      <Cursor />
      <Nav />
      <Seo />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projekte" element={<ProjectsPage />} />
        <Route path="/projekt-starten" element={<ProjectStartPage />} />
        <Route path="/impressum" element={<LegalPage id="impressum" />} />
        <Route path="/datenschutz" element={<LegalPage id="datenschutz" />} />
        <Route path="/barrierefreiheit" element={<LegalPage id="barrierefreiheit" />} />
        <Route path="/leistungsgebiet" element={<RegionPage />} />
        <Route path="/leistungsgebiet/:slug" element={<LocationPage />} />
        <Route path="/kontakt" element={<ContactPage />} />
        <Route path="/ueber-uns" element={<AboutPage />} />
        <Route path="/branchen/:slug" element={<IndustryPage />} />
        <Route path="/leistungen" element={<ServicesIndexPage />} />
        <Route path="/leistungen/:slug" element={<ServiceDetailPage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/tools/website-check" element={<WebsiteCheckPage />} />
        <Route path="/gentlesuite" element={<GentleSuiteIndexPage />} />
        <Route path="/projects" element={<Navigate to="/projekte" replace />} />
        <Route path="/projekte/:slug" element={<ProjectPage />} />
        <Route path="/work/:slug" element={<Navigate to="/projekte" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
