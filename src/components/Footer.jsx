'use client'
import { site, navLinks } from '@/data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#162B1E] text-white/80">
      <div className="container-wide py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-10 md:gap-16">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                <span className="text-gold text-lg font-serif font-bold">DS</span>
              </div>
              <div>
                <span className="font-serif text-lg text-white tracking-tight block leading-tight">
                  Dr. Shaik&apos;s Dental
                </span>
                <span className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-sans">
                  &amp; Implant Center
                </span>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed font-sans max-w-xs">
              Premium dental care with comfort, precision, and trust. 
              Advanced dentistry designed around you.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-sm text-gold uppercase tracking-wider mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-white/60 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm text-gold uppercase tracking-wider mb-6">
              Contact Details
            </h4>
            <div className="space-y-4 font-sans text-sm text-white/60">
              <p>{site.address}</p>
              <a href={`tel:${site.phone}`} className="block hover:text-gold transition-colors">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="block hover:text-gold transition-colors break-all">
                {site.email}
              </a>
              <p>{site.timings}</p>
            </div>
            <div className="flex items-center gap-4 mt-6">
              {['facebook', 'instagram', 'youtube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center
                             hover:border-gold/50 hover:bg-gold/10 transition-all duration-300 group"
                  aria-label={social}
                >
                  <span className="text-xs text-white/40 group-hover:text-gold uppercase">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 font-sans">
            &copy; {year} {site.shortName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/40 font-sans">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
