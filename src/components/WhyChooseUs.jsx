'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { whyChooseUs } from '@/data'

export default function WhyChooseUs() {
  const [imgError, setImgError] = useState(false)

  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-4xl overflow-hidden shadow-luxury-lg">
              {imgError ? (
                <div className="w-full h-full bg-gradient-to-br from-forest to-forest/80 
                              flex items-center justify-center">
                  <div className="text-center p-12 text-white">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/10 flex items-center justify-center">
                      <span className="text-4xl">🏆</span>
                    </div>
                    <p className="font-serif text-2xl italic opacity-80">
                      Why patients trust us
                    </p>
                  </div>
                </div>
              ) : (
                <img
                  src="/images/why-choose-us.webp"
                  alt="Dr. Shaik's Dental Clinic"
                  className="w-full h-full object-cover img-sharp"
                  onError={() => setImgError(true)}
                />
              )}
            </div>
            <div className="absolute -top-4 -left-4 w-full h-full rounded-4xl border border-gold/10 -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <span className="text-xs font-sans text-gold uppercase tracking-[0.25em]">
              Why Choose Us
            </span>
            <h2 className="section-title">
              Why We&apos;re the<br />
              <span className="text-gradient">Right Choice</span>
            </h2>

            <div className="space-y-5">
              {whyChooseUs.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-forest/5 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-charcoal mb-1">{item.title}</h4>
                    <p className="text-sm text-muted font-sans leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
