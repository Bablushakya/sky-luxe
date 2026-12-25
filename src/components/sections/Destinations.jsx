import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import Button from '../ui/Button'
import VisaDestinationsGrid from './VisaDestinationsGrid'

export default function Destinations() {
  return (
    <section className="py-24 bg-white" id="destinations">
      <div className="max-width-container mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <Reveal><SectionEyebrow>Approved Visa &amp; Travel Coverage</SectionEyebrow></Reveal>
            <Reveal delay={0.1}><SectionTitle>Popular Destinations</SectionTitle></Reveal>
            <Reveal delay={0.2}><GoldDivider /></Reveal>
            <Reveal delay={0.3}>
              <p className="text-text-sec max-w-2xl leading-relaxed text-base">
                Serving customers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the United Arab Emirates.
                Eligibility and final approvals remain subject to nationality, residency status, and the relevant government authorities.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.3}>
            <Button to="/destinations" variant="outline-navy">Explore Destinations</Button>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <VisaDestinationsGrid showHeading={false} />
        </Reveal>
      </div>
    </section>
  )
}
