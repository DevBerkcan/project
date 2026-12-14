import { InteractivePhotoStack } from '../components/ui/photo-stack'
import { teamProfiles } from '../data/siteContent'
import { trackEvent } from '../lib/analytics'

// Booking opens the person's Google Calendar page in a new tab; nothing from Google loads on this page.
const bookable = teamProfiles.filter((profile) => profile.bookingUrl)

export default function Team() {
  const trackBooking = (name: string) => trackEvent('bookingClicked', { location: 'home-team', person: name })

  return (
    <section id="team" className="overflow-x-clip px-6 md:px-10 py-24 md:py-36 bg-brand-light text-brand-dark">
      <div className="flex items-baseline justify-between mb-14 md:mb-20">
        <span className="text-[11px] tracking-[0.25em] uppercase text-brand-dark/60">05 — Studio</span>
        <span className="text-[11px] tracking-[0.25em] uppercase text-brand-dark/60">Menschen & Rollen</span>
      </div>

      <div className="grid lg:grid-cols-12 gap-14 lg:gap-8 items-center">
        <div className="lg:col-span-4">
          <h2 className="font-display font-semibold text-[8vw] md:text-[3.5vw] leading-[0.95]">
            Das Team
            <span className="block text-brand-secondary">hinter der Arbeit.</span>
          </h2>

          {bookable.length > 0 && (
            <div className="mt-10">
              <p className="text-[11px] tracking-[0.25em] uppercase text-brand-dark/60">Kostenloses Erstgespräch</p>
              <p className="mt-3 max-w-sm leading-relaxed text-brand-dark/70">Buchen Sie direkt einen Termin per Video oder Telefon, bei der Person, die zu Ihrem Vorhaben passt.</p>
              <ul className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
                {bookable.map((profile) => (
                  <li key={profile.name}>
                    <a
                      href={profile.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackBooking(profile.name)}
                      className="group inline-flex items-center gap-3 rounded-full bg-brand-dark py-1.5 pl-1.5 pr-5 text-sm text-brand-light transition-colors hover:bg-brand-primary hover:text-brand-dark"
                    >
                      <img src={profile.src} alt="" width={40} height={40} loading="lazy" decoding="async" className="size-10 rounded-full bg-brand-light object-cover object-top" />
                      <span>
                        Termin mit <strong className="font-semibold">{profile.name}</strong> ↗
                        <span className="sr-only"> ({profile.role}, Google Kalender, öffnet in neuem Tab)</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="lg:col-span-8">
          <InteractivePhotoStack items={teamProfiles} onBookingClick={(item) => trackBooking(item.name)} />
        </div>
      </div>
    </section>
  )
}
