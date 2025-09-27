// Enhanced Hero section with auto-alternating carousel
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Container from './Container'
import Button from './Button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const heroSlides = [
  {
    id: 'operational-support',
    image: '/images/staff.jpg',
    category: 'Operational & Administrative Support',
    title: 'Optimizing Efficiency For Maximum Productivity',
    description: 'We streamline operations, enhance workflow management, and ensure compliance, allowing your organization to focus on growth and impact.',
    ctaText: 'Partner With Us Today',
    ctaLink: '/contact'
  },
  {
    id: 'organizational-mission',
    image: '/images/grouppeople.jpg',
    category: 'Organizational Mission',
    title: 'Supporting Your Mission, Every Step Of The Way',
    description: "We'll handle the complexities of operations, finance, and compliance so you can focus on making a lasting impact in the communities you serve.",
    ctaText: 'Discover Our Services',
    ctaLink: '/services'
  },
  {
    id: 'financial-advisory',
    image: '/images/profit.jpg',
    category: 'Financial & Compliance Advisory',
    title: 'Guiding You Toward Financial Stability',
    description: 'From financial planning to regulatory compliance, we provide expert solutions to safeguard your organization\'s financial health and accountability.',
    ctaText: 'Partner With Us Today',
    ctaLink: '/contact'
  },
  {
    id: 'strategic-consulting',
    image: '/images/profitgraph.jpg',
    category: 'Strategic & Growth Consulting',
    title: 'Empowering Organizations For Sustainable Success',
    description: 'Our expert team provides strategic insights to drive growth, leadership excellence, and long-term impact for both nonprofits and businesses.',
    ctaText: 'Partner With Us Today',
    ctaLink: '/contact'
  },
  {
    id: 'technology-solutions',
    image: '/images/tech2.jpg',
    category: 'Technology & Innovation Solutions',
    title: 'Transforming Organizations With Cutting-Edge Solutions',
    description: 'Leverage technology to enhance efficiency, security, and innovation in both nonprofit and for-profit sectors.',
    ctaText: 'Partner With Us Today',
    ctaLink: '/contact'
  }
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-advance slides every 6 seconds
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  const currentSlideData = heroSlides[currentSlide]

  return (
    <section className="relative bg-gray-900 text-white overflow-hidden h-screen min-h-[600px] flex items-center">
      {/* Background Images with Transition */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover blur-sm"
            priority={index === 0}
          />
        </div>
      ))}
      
      {/* Gradient Overlay */}
<div className="absolute inset-0 bg-gradient-to-r from-blue-300/30 via-blue-200/20 to-blue-100/10"></div>
      
      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all duration-300 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all duration-300 group"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
      </button>
      
      {/* Content */}
      <div className="relative z-10 w-full">
        <Container>
          <div className="py-8 md:py-16">
            <div className="max-w-5xl">
              {/* Category Badge */}
              <div className="inline-block bg-primary-600/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6 border border-primary-500/30">
                {currentSlideData.category}
              </div>
              
              {/* Main Title with Animation */}
              <h1 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight animate-fade-in">
                {currentSlideData.title}
              </h1>
              
              {/* Description */}
              <p className="text-lg md:text-xl lg:text-2xl mb-8 text-gray-200 max-w-4xl leading-relaxed animate-fade-in-delay">
                {currentSlideData.description}
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-delay-2">
                <Button 
                  href={currentSlideData.ctaLink} 
                  variant="primary" 
                  size="large"
                  className="transform hover:scale-105 transition-all duration-300"
                >
                  {currentSlideData.ctaText}
                </Button>
                <Button 
                  href="/about" 
                  variant="secondary" 
                  size="large"
                  className="transform hover:scale-105 transition-all duration-300"
                >
                  Learn More About Us
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
        <div
          className="h-full bg-primary-400 transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / heroSlides.length) * 100}%` }}
        />
      </div>
    </section>
  )
}