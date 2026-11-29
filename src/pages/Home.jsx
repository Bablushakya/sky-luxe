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
