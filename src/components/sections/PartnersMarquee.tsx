'use client'

import Image from 'next/image'

const partners = [
  { name: 'Booking.com', logo: '/images/partner-logos-4.png', width: 150, height: 32 },
  { name: 'Expedia', logo: '/images/logo-expedia.svg', width: 130, height: 32 },
  { name: 'Airbnb', logo: '/images/about-logo-card.png', width: 110, height: 32 },
  { name: 'VRBO', logo: '/images/partner-logos-2.png', width: 90, height: 32 },
  { name: 'PriceLabs', logo: '/images/partner-logos-3.png', width: 130, height: 32 },
  { name: 'Minut', logo: '/images/logo-minut.svg', width: 95, height: 32 },
]

export default function PartnersMarquee() {
  return (
    <section className="bg-slate-dark py-10 overflow-hidden border-t border-white/10">
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-dark to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-dark to-transparent z-10" />

        {/* Marquee container - CSS animation for better performance */}
        <div
          className="flex items-center gap-16 md:gap-24 whitespace-nowrap animate-marquee"
          style={{ willChange: 'transform' }}
        >
          {/* Duplicate for seamless loop */}
          {[...partners, ...partners, ...partners, ...partners].map((partner, i) => (
            <div
              key={i}
              className="flex items-center justify-center shrink-0"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                className="object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
                style={{ filter: 'brightness(0) invert(1)' }}
                loading="eager"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
