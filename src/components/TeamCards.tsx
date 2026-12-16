import type { TeamProfile } from '../data/siteContent'
import { trackEvent } from '../lib/analytics'

// Booking runs on Google Calendar appointment pages. They open in a new tab instead of an
// embedded iframe, so this site loads nothing from Google before consent.

const tones = {
  light: {
    card: 'border-brand-dark/15',
    photo: 'bg-brand-dark/5',
    role: 'text-brand-dark/65',
    button: 'bg-brand-dark text-brand-light hover:bg-brand-primary hover:text-brand-dark',
  },
  dark: {
    card: 'border-brand-light/15',
    photo: 'bg-brand-light/5',
    role: 'text-brand-light/70',
    button: 'bg-brand-primary text-brand-dark hover:bg-brand-secondary',
  },
} as const

type TeamCardsProps = {
  profiles: TeamProfile[]
  tone: keyof typeof tones
  /** Tracking location of the booking click, e.g. `home-team`. */
  location: string
  /** Grid columns from the `lg` breakpoint on; below that two columns, one on phones. */
  columns?: 2 | 3
}

/** Team members side by side: photo, name and role, with the booking button below. */
export default function TeamCards({ profiles, tone, location, columns = profiles.length >= 3 ? 3 : 2 }: TeamCardsProps) {
  const style = tones[tone]
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''}`}>
      {profiles.map((profile) => (
        <li key={profile.name} className={`flex flex-col rounded-xl border p-3 ${style.card}`}>
          <img
            src={profile.src}
            alt=""
            width={480}
            height={600}
            loading="lazy"
            decoding="async"
            className={`aspect-[4/5] w-full rounded-lg object-cover object-top ${style.photo}`}
          />
          <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
            <h3 className="font-display font-semibold text-2xl">{profile.name}</h3>
            <p className={`mt-1 text-sm ${style.role}`}>{profile.role}</p>
            {profile.bookingUrl && (
              // mt-auto keeps the buttons on one line when names or roles wrap differently.
              <div className="mt-auto pt-6">
                <a
                  href={profile.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('bookingClicked', { location, person: profile.name })}
                  className={`inline-flex w-full justify-center whitespace-nowrap rounded-full px-5 py-3 text-sm uppercase tracking-[0.14em] transition-colors ${style.button}`}
                >
                  Termin buchen ↗
                  <span className="sr-only"> mit {profile.name} (Google Kalender, öffnet in neuem Tab)</span>
                </a>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
