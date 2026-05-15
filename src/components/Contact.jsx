'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { site } from '@/data'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    treatment: '',
    time: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const message = `Hi Dr. Shaik's Dental, I'd like to book an appointment:
Name: ${formData.name}
Phone: ${formData.phone}
Treatment: ${formData.treatment}
Preferred Time: ${formData.time}`
    const encoded = encodeURIComponent(message)
    window.open(`https://wa.me/${site.whatsapp}?text=${encoded}`, '_blank')
    setFormData({ name: '', phone: '', treatment: '', time: '' })
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="section-padding bg-ivory">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-sans text-gold uppercase tracking-[0.25em]">
              Get In Touch
            </span>
            <h2 className="section-title mt-4 mb-8">Contact Us</h2>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-sans text-sm text-muted">Phone</p>
                  <a href={`tel:${site.phone}`} className="font-serif text-lg text-charcoal hover:text-gold transition-colors">
                    {site.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-sans text-sm text-muted">Email</p>
                  <a href={`mailto:${site.email}`} className="font-serif text-lg text-charcoal hover:text-gold transition-colors break-all">
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-sans text-sm text-muted">Address</p>
                  <p className="font-serif text-lg text-charcoal">{site.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-sans text-sm text-muted">Working Hours</p>
                  <p className="font-serif text-lg text-charcoal">{site.timings}</p>
                </div>
              </div>
            </div>

            <div className="gold-line" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="card-luxury p-6 md:p-8">
              <h3 className="font-serif text-2xl text-charcoal mb-6">Book an Appointment</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-sans text-xs text-muted uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-ivory border border-beige 
                               font-sans text-charcoal placeholder:text-muted/50
                               focus:outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/10
                               transition-all duration-300"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs text-muted uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-ivory border border-beige 
                               font-sans text-charcoal placeholder:text-muted/50
                               focus:outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/10
                               transition-all duration-300"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs text-muted uppercase tracking-wider mb-2">
                    Treatment Interested In
                  </label>
                  <select
                    value={formData.treatment}
                    onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-ivory border border-beige 
                               font-sans text-charcoal
                               focus:outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/10
                               transition-all duration-300"
                  >
                    <option value="">Select treatment</option>
                    <option>Dental Implants</option>
                    <option>Root Canal Treatment</option>
                    <option>Smile Design</option>
                    <option>Teeth Whitening</option>
                    <option>Braces & Aligners</option>
                    <option>Cosmetic Dentistry</option>
                    <option>General Checkup</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-sans text-xs text-muted uppercase tracking-wider mb-2">
                    Preferred Time
                  </label>
                  <input
                    type="text"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-ivory border border-beige 
                               font-sans text-charcoal placeholder:text-muted/50
                               focus:outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/10
                               transition-all duration-300"
                    placeholder="e.g., Tomorrow 10 AM"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  {submitted ? '✓ Sent via WhatsApp' : 'Book via WhatsApp'}
                </button>
                <p className="text-[11px] text-muted/60 text-center font-sans">
                  We&apos;ll respond within 30 minutes during working hours
                </p>
              </form>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12"
        >
          <div className="rounded-3xl overflow-hidden shadow-luxury h-[300px] md:h-[400px] relative">
            <iframe
              src={site.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location"
            />
          </div>
          <div className="mt-4 flex justify-center">
            <a
              href={site.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-forest text-white 
                         rounded-full text-sm font-sans font-medium tracking-wide
                         hover:bg-forest/90 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
