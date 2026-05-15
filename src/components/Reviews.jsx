'use client'
import { motion } from 'framer-motion'
import { reviews } from '@/data'

export default function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-ivory overflow-hidden">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-sans text-gold uppercase tracking-[0.25em]">
            Testimonials
          </span>
          <h2 className="section-title mt-4">What Our Patients Say</h2>
          <p className="section-subtitle">
            Real reviews from real patients
          </p>
        </motion.div>

        <div className="relative">
          <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused]">
            {[...reviews, ...reviews].map((review, i) => (
              <div
                key={`${review.name}-${i}`}
                className="flex-shrink-0 w-[350px] md:w-[400px] bg-white rounded-3xl p-6 md:p-8 
                           shadow-luxury border border-beige/50"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg
                      key={s}
                      className={`w-4 h-4 ${s < review.rating ? 'text-gold' : 'text-beige'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="font-sans text-sm md:text-base text-charcoal/80 leading-relaxed mb-4">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-sm text-charcoal">{review.name}</span>
                  <span className="text-xs text-muted font-sans">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
