export const routes = {
  home: '/',
  projects: '/projekte',
  project: (slug: string) => `/projekte/${slug}`,
  projectStart: '/projekt-starten',
  services: '/leistungen',
  service: (slug: string) => `/leistungen/${slug}`,
  gentlesuite: '/gentlesuite',
  region: '/leistungsgebiet',
  location: (slug: string) => `/leistungsgebiet/${slug}`,
  contact: '/kontakt',
  /** Booking section on the contact page. */
  contactBooking: '/kontakt#erstgespraech',
  about: '/ueber-uns',
  industry: (slug: string) => `/branchen/${slug}`,
  websiteCheck: '/tools/website-check',
  blog: '/blog',
  post: (slug: string) => `/blog/${slug}`,
  legal: {
    impressum: '/impressum',
    datenschutz: '/datenschutz',
    barrierefreiheit: '/barrierefreiheit',
  },
} as const
