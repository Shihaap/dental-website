'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { beforeAfter } from '@/data'

export default function BeforeAfter() {
  const [errors, setErrors] = useState({})

  const handleError = (label) => {
    setErrors((prev) => ({ ...prev, [label]: true }))
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-sans text-gold uppercase tracking-[0.25em]">
            Transformations
          </span>
          <h2 className="section-title mt-4">Before &amp; After</h2>
          <p className="section-subtitle">
            Real results from our patients
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {beforeAfter.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-luxury 
                            transition-all duration-500 group-hover:shadow-luxury-lg relative">
                {errors[item.label] || !item.image ? (
                  <div className="w-full h-full bg-gradient-to-br from-beige to-ivory 
                                flex items-center justify-center relative">
                    <div className="absolute inset-0 flex items-center justify-center gap-1">
                      <div className="w-1/2 h-full bg-forest/5 flex items-center justify-center">
                        <span className="text-xs text-muted font-sans">Before</span>
                      </div>
                      <div className="w-1/2 h-full bg-forest/10 flex items-center justify-center">
                        <span className="text-xs text-muted font-sans">After</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <img
                    src={item.image}
                    alt={`${item.label} before and after`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 img-sharp"
                    onError={() => handleError(item.label)}
                  />
                )}

              </div>
              <div className="mt-4 text-center">
                <h4 className="font-serif text-lg text-charcoal">{item.label}</h4>
                <p className="text-xs text-muted font-sans mt-1">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
