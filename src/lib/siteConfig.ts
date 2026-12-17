export const siteConfig = {
  name: 'Gentle Group Studios',
  url: 'https://www.gentlegroup.de',
  locale: 'de_DE',
  email: 'office@gentlegroup.de',
  // Approved for public use by the owner (2026-11-09); same number as in the imprint.
  phone: { display: '+49 175 4701892', e164: '+491754701892' },
  // Same number, confirmed for WhatsApp by the owner (2026-12-14).
  whatsapp: `https://wa.me/491754701892?text=${encodeURIComponent('Hallo Gentle Group Studios, ich interessiere mich für ein Projekt.')}`,
  founder: { name: 'Berk-Can Atesoglu', jobTitle: 'Founder & Lead Developer' },
  // Verified social profiles only (exact URLs). Instagram confirmed by the owner (2026-12-12),
  // LinkedIn company page and the verified Google Business Profile (permanent Maps CID link)
  // confirmed by the owner (2026-12-16). Clutch profile published, confirmed by the owner (2026-12-16).
  sameAs: [
    'https://www.instagram.com/gentlegroupstudios/',
    'https://www.linkedin.com/company/gentlegroupstudios/',
    'https://maps.google.com/?cid=896538338114558197',
    'https://clutch.co/profile/gentle-group-studios',
  ] as string[],
  // Verified Google Business Profile (2026-12-16); used as hasMap in the LocalBusiness data.
  googleBusinessProfile: 'https://maps.google.com/?cid=896538338114558197',
  instagram: 'https://www.instagram.com/gentlegroupstudios/',
  linkedin: 'https://www.linkedin.com/company/gentlegroupstudios/',
  defaultImage: 'https://www.gentlegroup.de/og-default.png',
  defaultImageAlt: 'Gentle Group Studios — individuelle Software, Web-Apps, Websites und KI-Automatisierung',
  logo: 'https://www.gentlegroup.de/logo/gentle-group-studios-navy.png',
  // Customer-facing office address approved for public use.
  location: {
    streetAddress: 'Girardetstraße 17',
    locality: 'Wuppertal',
    postalCode: '42109',
    region: 'Nordrhein-Westfalen',
    country: 'DE',
  },
  // Confirmed by the owner (2026-11-27): the first consultation is free of charge.
  freeInitialConsultation: true,
  // Market region, not office locations.
  areaServed: ['Wuppertal', 'Nordrhein-Westfalen', 'Deutschland'],
} as const

export function copyrightNotice(year = new Date().getFullYear()): string {
  return `© ${year} ${siteConfig.name}`
}
