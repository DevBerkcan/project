import { Link } from 'react-router'
import { teamProfiles } from '../data/siteContent'
import { routes } from '../lib/routes'
import TeamCards from './TeamCards'

const bookable = teamProfiles.filter((profile) => profile.bookingUrl)

export default function BookingOptions({ location }: { location: string }) {
  if (bookable.length === 0) return null
  return (
    <div>
      <TeamCards profiles={bookable} tone="dark" location={location} columns={2} />
      <p className="mt-4 text-sm text-brand-light/60">
        Die Terminbuchung läuft über Google Kalender und öffnet sich in einem neuen Tab. Hinweise dazu finden Sie in unserer{' '}
        <Link to={routes.legal.datenschutz} className="underline underline-offset-4 hover:text-brand-primary">Datenschutzerklärung</Link>.
      </p>
    </div>
  )
}
