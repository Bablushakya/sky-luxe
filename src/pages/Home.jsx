import Seo from '../components/seo/Seo'
import { FAQ } from '../constants/faq'
import { buildFaqSchema } from '../utils/seoSchemas'
import Hero from '../components/sections/Hero'
import SearchPanel from '../components/sections/SearchPanel'
import Services from '../components/sections/Services'
import WhyChoose from '../components/sections/WhyChoose'
import Destinations from '../components/sections/Destinations'
import UmrahServices from '../components/sections/UmrahServices'
import Testimonials from '../components/sections/Testimonials'
import CtaBand from '../components/sections/CtaBand'
import FaqSection from '../components/sections/FaqSection'
import Contact from '../components/sections/Contact'

const HOME_SCHEMA = buildFaqSchema(FAQ)

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        title="Travel Agency in UAE | Visas, Flights, Hotels & Holidays"
        description="Serving customers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the UAE — plus Umrah guidance, flight bookings, hotel reservations, and holiday planning."
        schema={HOME_SCHEMA}
      />
      <Hero />
      <SearchPanel />
      <Services />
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
