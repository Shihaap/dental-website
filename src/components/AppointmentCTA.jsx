'use client'
import { motion } from 'framer-motion'
import { site } from '@/data'

export default function AppointmentCTA() {
  return (
    <section className="relative py-20 md:py-28 bg-forest overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] blob-bg bg-gold/5" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] blob-bg bg-white/5" />

      <div className="container-wide relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-serif mb-6 leading-tight">
            Book Your Consultation Today
          </h2>
          <p className="text-white/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Experience modern dental care with comfort, precision, and trust.
            Take the first step toward your perfect smile.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${site.phone}`} className="btn-gold">
              Call Now
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white 
                         font-sans font-medium text-sm tracking-wider uppercase 
                         rounded-full border border-white/30
                         transition-all duration-300
                         hover:bg-white hover:text-forest hover:shadow-lg"
            >
              WhatsApp Appointment
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
