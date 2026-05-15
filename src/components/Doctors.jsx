'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { doctor } from '@/data'

export default function Doctors() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="doctors" className="section-padding bg-white" itemScope itemType="https://schema.org/Physician">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-sans text-gold uppercase tracking-[0.25em]">
            Our Specialist
          </span>
          <h2 className="section-title mt-4">Meet Our Chief Dental Surgeon</h2>
          <p className="section-subtitle">
            Periodontist &amp; Implant Specialist with over a decade of clinical expertise
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="relative rounded-4xl overflow-hidden shadow-luxury-lg">
                  {imgError ? (
                    <div className="w-full aspect-[3/4] bg-gradient-to-br from-forest to-forest/80 
                                  flex items-center justify-center">
                      <span className="text-6xl">👨‍⚕️</span>
                    </div>
                  ) : (
                    <img
                      src={doctor.image}
                      alt={`Dr. ${doctor.name}`}
                      className="w-full aspect-[3/4] object-cover img-sharp"
                      onError={() => setImgError(true)}
                      itemProp="image"
                    />
                  )}
                </div>

                <div className="absolute -bottom-3 -right-3 w-full h-full rounded-4xl border border-gold/10 -z-10" />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-6 bg-forest rounded-3xl p-6 text-center"
                >
                  <p className="text-gold font-serif text-sm uppercase tracking-[0.2em]">
                    We Started This Practice Since
                  </p>
                  <p className="text-white font-serif text-4xl md:text-5xl font-bold mt-2">
                    {doctor.since}
                  </p>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <span className="text-xs font-sans text-gold uppercase tracking-[0.25em]">
                Chief Dental Surgeon
              </span>
              <h3 className="font-serif text-3xl md:text-4xl text-charcoal leading-tight" itemProp="name">
                {doctor.name}
              </h3>
              <p className="text-sm text-gold font-sans uppercase tracking-wider font-medium">
                {doctor.qualification}
              </p>

              <div className="gold-line" />

              <p className="text-muted text-sm font-sans leading-relaxed italic border-l-2 border-gold/30 pl-4">
                {doctor.tagline}
              </p>

              <div className="space-y-4 text-muted leading-relaxed font-sans text-[15px]">
                <p>{doctor.bio}</p>

                <div className="bg-ivory rounded-3xl p-6 border border-beige/50">
                  <p className="text-charcoal font-serif text-lg italic leading-relaxed">
                    {doctor.philosophy}
                  </p>
                </div>

                <p className="font-medium text-charcoal">Beyond periodontics, we provide comprehensive full-mouth rehabilitation, integrating a wide range of advanced treatments including:</p>

                <ul className="space-y-2">
                  {doctor.services.map((service, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-gold mt-1 flex-shrink-0">✦</span>
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-forest/5 rounded-3xl p-6 border border-beige/50">
                  <p className="font-serif text-lg text-charcoal font-medium mb-2">
                    Research &amp; Innovation
                  </p>
                  <p>{doctor.research}</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 bg-ivory rounded-4xl p-8 md:p-10 border border-beige/50"
          >
            <h4 className="font-serif text-xl text-charcoal text-center mb-6">
              Core Competencies
            </h4>
            <div className="flex flex-wrap justify-center gap-3">
              {doctor.competencies.map((item) => (
                <span
                  key={item}
                  className="px-5 py-2.5 bg-white rounded-full text-sm font-sans text-charcoal 
                             border border-beige shadow-sm hover:border-gold/30 hover:shadow-gold 
                             transition-all duration-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 grid grid-cols-3 gap-4"
          >
            {doctor.stats.map((stat) => (
              <div key={stat.label}
                   className="text-center p-6 bg-forest rounded-3xl border border-white/10
                              hover:shadow-[0_0_30px_rgba(166,124,82,0.15)] transition-all duration-500">
                <p className="font-serif text-2xl md:text-3xl text-gold font-bold">{stat.number}</p>
                <p className="text-xs text-white/70 font-sans mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
