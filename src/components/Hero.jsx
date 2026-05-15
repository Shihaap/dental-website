'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { site } from '@/data'

export default function Hero() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] -translate-y-1/2 blob-bg bg-gold/10"
           style={{ filter: 'blur(100px)' }} />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] blob-bg bg-forest/5" />

      <div className="container-wide w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="inline-block text-xs font-sans text-gold uppercase tracking-[0.25em] mb-6">
                Premium Dental Care
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-charcoal leading-[1.1] tracking-tight">
                Advanced Dentistry{' '}
                <span className="text-gradient">Designed Around</span>{' '}
                Comfort &amp; Precision
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="text-muted text-lg md:text-xl leading-relaxed max-w-xl"
            >
              {site.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              className="flex flex-wrap gap-4"
            >
              <a href="#contact" className="btn-primary">
                Book Appointment
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                WhatsApp Us
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7, ease: 'easeOut' }}
              className="flex flex-wrap items-center gap-8 pt-4"
            >
              {[
                { num: '700+', label: 'Happy Patients' },
                { num: '5.0', label: 'Star Reviews' },
                { num: 'Modern', label: 'Equipment' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span className="font-sans text-sm text-muted">
                    <span className="text-charcoal font-medium">{item.num}</span> {item.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-4xl overflow-hidden shadow-luxury-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-forest/10 to-transparent z-10" />
              {imgError ? (
                <div className="w-full h-full bg-gradient-to-br from-forest to-forest/80 flex items-center justify-center">
                  <div className="text-center p-8">
                    <span className="text-7xl">🦷</span>
                  </div>
                </div>
              ) : (
                <img
                  src="/images/hero-clinic.webp"
                  alt="Dr. Shaik's Dental Clinic"
                  className="w-full h-full object-cover img-sharp"
                  onError={() => setImgError(true)}
                />
              )}
            </div>
            <div className="absolute -bottom-4 -left-4 w-full h-full rounded-4xl border border-gold/10 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
