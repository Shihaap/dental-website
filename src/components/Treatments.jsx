'use client'
import { motion } from 'framer-motion'
import { treatments } from '@/data'

export default function Treatments() {
  return (
    <section id="treatments" className="section-padding bg-ivory">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-sans text-gold uppercase tracking-[0.25em]">
            Our Services
          </span>
          <h2 className="section-title mt-4">Our Treatments</h2>
          <p className="section-subtitle">
            Comprehensive dental care solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {treatments.map((treatment, i) => (
            <motion.div
              key={treatment.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="card-luxury p-6 md:p-8 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-forest/5 flex items-center justify-center mb-5
                            group-hover:bg-forest/10 transition-all duration-500">
                <span className="text-2xl">{treatment.icon}</span>
              </div>
              <h3 className="font-serif text-xl text-charcoal mb-3">{treatment.title}</h3>
              <p className="font-sans text-sm text-muted leading-relaxed mb-5">
                {treatment.description}
              </p>
              <div className="flex items-center gap-2 text-gold text-sm font-sans font-medium
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Learn More</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
