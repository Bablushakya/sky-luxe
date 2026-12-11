import { Link } from 'react-router-dom'
import { ArrowRight, Compass } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import Button from '../ui/Button'
import { DESTINATIONS } from '../../constants/destinations'

function DestCard({ dest, className = '' }) {
  return (
    <Link
      to={`/destinations/${dest.id}`}
      className={`group relative rounded-xl overflow-hidden cursor-pointer block border border-white/10 hover:border-gold/40 transition-all duration-500 shadow-md hover:shadow-xl ${className}`}
    >
      <img
        src={dest.image}
        alt={`${dest.name} — ${dest.country}`}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-black/20 group-hover:from-navy/95 transition-all duration-300" />

      <div className="absolute top-4 left-4">
        <span className="font-inter text-[10px] font-semibold uppercase tracking-widest text-white/90 bg-navy/80 backdrop-blur-md px-2.5 py-1 rounded">
          {dest.region}
        </span>
      </div>

      <div className="absolute bottom-5 left-5 right-5">
        <h3 className="font-playfair text-white font-bold mb-1 text-2xl group-hover:text-gold transition-colors flex items-center justify-between">
          <span>{dest.name}</span>
          <ArrowRight size={18} className="text-gold opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
        </h3>
        <p className="font-inter text-xs text-white/75 line-clamp-1 mb-2 font-light">
          {dest.tagline}
        </p>
        <div className="flex items-center gap-3 font-inter text-[11px] text-white/80">
          <span className="flex items-center gap-1 text-gold">
            <Compass size={12} />
            {dest.bestTime}
          </span>
          <span>•</span>
          <span>{dest.temp}</span>
        </div>
      </div>
    </Link>
  )
}

export default function Destinations() {
  const [dubai, saudi, turkey, ...small] = DESTINATIONS

  return (
    <section className="py-24 bg-white" id="destinations">
      <div className="max-width-container mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div>
            <Reveal><SectionEyebrow>Destination-Based Travel</SectionEyebrow></Reveal>
            <Reveal delay={0.1}><SectionTitle>Popular Destinations</SectionTitle></Reveal>
            <Reveal delay={0.2}><GoldDivider /></Reveal>
            <Reveal delay={0.3}>
              <p className="text-text-sec max-w-lg leading-relaxed text-base">
                From the UAE and Saudi Arabia to iconic European, island, and Asian getaways — explore destinations we arrange flights, hotels, and packages for.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.3}>
            <Button to="/destinations" variant="outline-navy">Explore All Destinations</Button>
          </Reveal>
        </div>

        {/* Top editorial mosaic */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Reveal direction="left">
            <DestCard dest={dubai} className="h-[340px] sm:h-[460px] lg:h-[540px]" />
          </Reveal>
          <Reveal direction="right">
            <div className="grid grid-cols-1 sm:grid-rows-2 gap-6 lg:h-[540px]">
              <DestCard dest={saudi} className="h-[240px] sm:h-full" />
              <DestCard dest={turkey} className="h-[240px] sm:h-full" />
            </div>
          </Reveal>
        </div>

        {/* Bottom row */}
        <Reveal delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {small.map(dest => (
              <DestCard key={dest.id} dest={dest} className="h-60" />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
