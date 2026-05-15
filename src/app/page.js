import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TrustStats from '@/components/TrustStats'
import About from '@/components/About'
import Treatments from '@/components/Treatments'
import BeforeAfter from '@/components/BeforeAfter'
import Doctors from '@/components/Doctors'
import Reviews from '@/components/Reviews'
import WhyChooseUs from '@/components/WhyChooseUs'
import AppointmentCTA from '@/components/AppointmentCTA'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStats />
        <About />
        <Treatments />
        <BeforeAfter />
        <Doctors />
        <Reviews />
        <WhyChooseUs />
        <AppointmentCTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
