import Seo from '../components/seo/Seo'
import Hero from '../components/sections/Hero'
import SearchPanel from '../components/sections/SearchPanel'
import PartnerMarquee from '../components/sections/PartnerMarquee'
import Services from '../components/sections/Services'
import FeaturedPackages from '../components/sections/FeaturedPackages'
import WhyChoose from '../components/sections/WhyChoose'
import Destinations from '../components/sections/Destinations'
import UmrahServices from '../components/sections/UmrahServices'
import Testimonials from '../components/sections/Testimonials'
import CtaBand from '../components/sections/CtaBand'
import FaqSection from '../components/sections/FaqSection'
import Contact from '../components/sections/Contact'

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        description="Zahara Way Travel and Tourism — Trusted travel agency in the UAE offering Saudi Arabia & UAE visa assistance, Umrah visa guidance, flight bookings, hotel reservations, and custom holiday packages."
      />
      <Hero />
      <SearchPanel />
      <PartnerMarquee />
      <Services />
      <FeaturedPackages />
      <WhyChoose />
      <Destinations />
      <UmrahServices />
      <Testimonials />
      <CtaBand />
      <FaqSection />
      <Contact />
    </>
  )
}
