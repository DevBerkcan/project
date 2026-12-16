import TeamCards from '../components/TeamCards'
import { teamProfiles } from '../data/siteContent'

const hasBooking = teamProfiles.some((profile) => profile.bookingUrl)

export default function Team() {
  return (
    <section id="team" className="overflow-x-clip px-6 md:px-10 py-24 md:py-36 bg-brand-light text-brand-dark">
      <div className="flex items-baseline justify-between mb-14 md:mb-20">
        <span className="text-[11px] tracking-[0.25em] uppercase text-brand-dark/60">05 — Studio</span>
        <span className="text-[11px] tracking-[0.25em] uppercase text-brand-dark/60">Menschen & Rollen</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2 className="lg:col-span-7 font-display font-semibold text-[8vw] md:text-[3.5vw] leading-[0.95]">
          Das Team
          <span className="block text-brand-secondary">hinter der Arbeit.</span>
        </h2>
        {hasBooking && (
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.25em] uppercase text-brand-dark/60">Kostenloses Erstgespräch</p>
            <p className="mt-3 max-w-md leading-relaxed text-brand-dark/70">Buchen Sie direkt einen Termin per Video oder Telefon, bei der Person, die zu Ihrem Vorhaben passt.</p>
          </div>
        )}
      </div>

      <div className="mt-12 md:mt-16">
        <TeamCards profiles={teamProfiles} tone="light" location="home-team" />
      </div>
    </section>
  )
}
