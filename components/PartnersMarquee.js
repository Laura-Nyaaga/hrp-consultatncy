// Partners marquee carousel component - auto-scrolling as requested
import Image from 'next/image'

const partners = [
  { name: 'HRP Heaves Relief Program', logo: '/images/partners/hrp-heaves-relief-program.png' },
  { name: 'National Help Services', logo: '/images/partners/national-help-services.png' },
  { name: 'Pathway for Peace and Progress', logo: '/images/partners/pathway-for-peace-and-progress.png' },
  { name: 'Evolving Minds Therapy', logo: '/images/partners/evolving-minds-therapy.png' },
  { name: 'PAC Recycle Works', logo: '/images/partners/pac-recycle-works.png' },
  { name: 'Miss Eastlands Organization', logo: '/images/partners/miss-eastlands-organization.png' },
]

export default function PartnersMarquee() {
  return (
    <section className="py-12 bg-white border-y border-gray-200">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Trusted Partners</h2>
        <p className="text-gray-600">Organizations we're proud to work with</p>
      </div>
      
      {/* Marquee Container */}
      <div className="relative overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {/* First set of logos */}
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center mx-8 flex-shrink-0"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={320}
                height={160}
                className="h-16 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
        
        {/* Duplicate set for seamless loop */}
        <div className="flex animate-marquee2 whitespace-nowrap absolute top-0">
          {partners.map((partner, index) => (
            <div
              key={`duplicate-${index}`}
              className="flex items-center justify-center mx-8 flex-shrink-0"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={320}
                height={160}
                className="h-16 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
        
        {/* Fade out edges */}
        <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10"></div>
      </div>
    </section>
  )
}