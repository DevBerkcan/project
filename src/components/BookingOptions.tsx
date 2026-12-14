import { Link } from 'react-router'
import { teamProfiles } from '../data/siteContent'
import { routes } from '../lib/routes'
import { trackEvent } from '../lib/analytics'

// Booking runs on Google Calendar appointment pages. They open in a new tab instead of an
// embedded iframe, so this site loads nothing from Google before consent.
const bookable = teamProfiles.filter((profile) => profile.bookingUrl)

export default function BookingOptions({ location }: { location: string }) {
  if (bookable.length === 0) return null
  return (
    <div>
      <ul className="grid gap-px bg-brand-light/15 sm:grid-cols-2">
        {bookable.map((profile) => (
          <li key={profile.name} className="bg-brand-dark">
            <a
              href={profile.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('bookingClicked', { location, person: profile.name })}
              className="group flex h-full items-center gap-5 p-6 md:p-8 transition-colors hover:bg-brand-light/5"
            >
              <img
                src={profile.src}
                alt=""
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                className="size-16 md:size-20 shrink-0 rounded-full object-cover object-top"
              />
              <span className="min-w-0">
                <span className="block font-display font-semibold text-xl md:text-2xl">{profile.name}</span>
                <span className="mt-1 block text-sm text-brand-light/70">{profile.role}</span>
                <span className="mt-3 block text-sm uppercase tracking-[0.14em] text-brand-primary group-hover:text-brand-light transition-colors">
                  Termin wählen ↗<span className="sr-only"> (Google Kalender, öffnet in neuem Tab)</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-brand-light/60">
        Die Terminbuchung läuft über Google Kalender und öffnet sich in einem neuen Tab. Hinweise dazu finden Sie in unserer{' '}
        <Link to={routes.legal.datenschutz} className="underline underline-offset-4 hover:text-brand-primary">Datenschutzerklärung</Link>.
      </p>
    </div>
  )
}
