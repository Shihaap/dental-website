'use client'
import { motion } from 'framer-motion'
import { trustStats } from '@/data'

export default function TrustStats() {
  return (
    <section className="bg-forest py-16 md:py-20">
      <div className="container-wide">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {trustStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center p-6 md:p-8 rounded-3xl bg-white/5 backdrop-blur-sm
                         border border-white/10 hover:bg-white/10 transition-all duration-500
                         hover:shadow-[0_0_30px_rgba(166,124,82,0.15)] group"
            >
              <span className="text-3xl mb-3 block opacity-70">{stat.icon}</span>
              <p className="font-serif text-3xl md:text-4xl lg:text-5xl text-gold mb-2 
                           group-hover:scale-105 transition-transform duration-500">
                {stat.number}
              </p>
              <p className="font-sans text-sm md:text-base text-white/80">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
