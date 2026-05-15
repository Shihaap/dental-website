'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { aboutFeatures } from '@/data'

export default function About() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-4xl overflow-hidden shadow-luxury-lg">
              {imgError ? (
                <div className="w-full h-full bg-gradient-to-br from-forest to-forest/80 flex items-center justify-center">
                  <div className="text-center p-8">
                    <span className="text-5xl">🏥</span>
                  </div>
                </div>
              ) : (
                <img
                  src="/images/clinic-interior.webp"
                  alt="Dr. Shaik's Dental Clinic Interior"
                  className="w-full h-full object-cover img-sharp"
                  onError={() => setImgError(true)}
                />
              )}
            </div>
            <div className="absolute -bottom-4 -right-4 w-2/3 h-2/3 rounded-4xl bg-gold/5 -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-xs font-sans text-gold uppercase tracking-[0.25em]">
              About Us
            </span>
            <h2 className="section-title">
              Modern Dental Care With a{' '}
              <span className="text-gradient">Human Touch</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed">
              At Dr. Shaik&apos;s Dental Clinic &amp; Implant Center, we believe exceptional
              dental care begins with patient comfort. Our clinic combines advanced
              dental technology with a warm, personalized approach to create
              treatment experiences that feel less like a medical visit and more
              like premium healthcare.
            </p>
            <p className="text-muted leading-relaxed">
              From routine checkups to complex implant surgeries, every procedure
              is performed with precision, care, and attention to detail. Our team
              of experienced specialists uses state-of-the-art equipment and
              gentle techniques to ensure your comfort throughout.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {aboutFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-forest/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-sans text-sm text-charcoal">{feature}</span>
                </div>
              ))}
            </div>

            <div className="gold-line mt-6" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
