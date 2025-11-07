import React, { useEffect, useState } from 'react'
import { ChevronRight, ChevronLeft, Play, Pause, Sparkles } from 'lucide-react'

const slides = [
  {
    title: 'A proud team of experienced engineers with an innovative approach.',
    text: 'Precise Tools has a qualified team of engineers and professionals ready to take on new industry challenges.',
    cta: { label: 'KNOW MORE', href: '#about' },
    local: '/images/productgallary29.jpg',
    fallback: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&q=80',
    gradient: 'from-blue-500/25 to-purple-500/20',
    borderColor: 'border-blue-400',
    accentColor: 'bg-blue-500',
    buttonHover: 'hover:bg-blue-500'
  },
  {
    title: 'Your partner in manufacturing of foundry tooling, dies and fixtures.',
    text: 'Precise Tools has consistently embraced innovation to provide reliable services to a wide range of industries.',
    cta: { label: 'KNOW MORE', href: '#business' },
    local: '/images/productgallary26.jpg',
    fallback: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=1000&q=80',
    gradient: 'from-emerald-500/25 to-cyan-500/20',
    borderColor: 'border-emerald-400',
    accentColor: 'bg-emerald-500',
    buttonHover: 'hover:bg-emerald-500'
  },
  {
    title: 'Precise, reliable and agile tooling solutions.',
    text: 'For over the past decades, Precise Tools has been able to provide reliable tooling solutions with state-of-art technology.',
    cta: { label: 'KNOW MORE', href: '#our-solutions' },
    local: '/images/productgallary20.jpg',
    fallback: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1000&q=80',
    gradient: 'from-orange-500/25 to-red-500/20',
    borderColor: 'border-orange-400',
    accentColor: 'bg-orange-500',
    buttonHover: 'hover:bg-orange-500'
  },
]

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [imageLoaded, setImageLoaded] = useState(false)

  useEffect(() => {
    if (!isPlaying) return
    
    const id = setInterval(() => setIndex(i => (i + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [isPlaying])

  const currentSlide = slides[index]

  return (
    <div className="relative overflow-hidden group bg-white" style={{height: 620}}>
      {slides.map((s, i) => (
        <div 
          key={i} 
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Lightened Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} backdrop-blur-[1px]`} />
          
          {/* Animated Border Glow */}
          <div className={`absolute inset-0 border-4 ${s.borderColor} opacity-30 group-hover:opacity-50 transition-all duration-500 rounded-lg`} />
          
          {/* Content Container */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 h-full flex flex-col md:flex-row items-center justify-between gap-8">
            
            {/* Text Content */}
            <div className="text-slate-900 md:max-w-2xl pt-16 transform transition-transform duration-500 md:hover:translate-x-2">
              {/* Animated Heading */}
              <div className="relative mb-5">
                <h2 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
                  {s.title}
                </h2>
                {/* Subtle Underline */}
                <div className="absolute -bottom-3 left-0 w-0 h-1 bg-slate-900/40 md:group-hover:w-full transition-all duration-700 rounded-full" />
              </div>

              {/* Description with Glass Effect */}
              <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-8 bg-white/75 backdrop-blur-sm p-4 md:p-6 rounded-2xl border border-slate-200 md:hover:border-slate-300 shadow-sm md:shadow transition-all duration-300 text-slate-700 max-w-2xl">
                {s.text}
              </p>

              {/* Enhanced CTA Button */}
              <a 
                href={s.cta.href} 
                className="group relative inline-flex items-center gap-3 px-8 md:px-10 py-3 md:py-4 rounded-2xl font-bold text-base md:text-lg bg-white text-gray-900 shadow-2xl md:hover:shadow-3xl transform md:hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Animated Background */}
                <div className={`absolute inset-0 ${s.accentColor} transform scale-0 group-hover:scale-100 transition-transform duration-300`} />
                <span className="relative z-10 font-extrabold">{s.cta.label}</span>
                <ChevronRight size={20} className="relative z-10 transform group-hover:translate-x-2 transition-transform duration-300" />
                
                {/* Border Animation */}
                <div className="absolute inset-0 rounded-2xl border-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </div>

            {/* Enhanced Image Container */}
            <div className="pt-8 md:pt-12 transform transition-transform duration-500 md:hover:scale-105">
              <div className="relative">
                {/* Main Image Container with Colored Border */}
                <div className={`relative bg-white/20 backdrop-blur-sm rounded-3xl p-4 md:p-6 border-4 ${s.borderColor} shadow-2xl md:hover:shadow-3xl transition-all duration-500 group/image`}>
                  
                  {/* Bigger Image */}
                  <img
                    src={s.local}
                    onError={(e) => { e.currentTarget.src = s.fallback }}
                    onLoad={() => setImageLoaded(true)}
                    alt="slide"
                    className={`w-full max-w-[500px] md:max-w-[600px] h-[400px] md:h-[500px] object-cover rounded-2xl shadow-2xl transform md:group-hover/image:rotate-2 transition-transform duration-500 ${
                      imageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  
                  {/* Loading Animation */}
                  {!imageLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                    </div>
                  )}
                  
                  {/* Floating Elements */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 md:w-8 md:h-8 bg-yellow-400 rounded-full animate-bounce shadow-lg flex items-center justify-center">
                    <Sparkles size={12} className="text-white" />
                  </div>
                  <div className="absolute -bottom-2 -left-2 w-5 h-5 md:w-6 md:h-6 bg-cyan-400 rounded-full animate-pulse shadow-lg" />
                </div>

                {/* Decorative Corner Accents */}
                <div className={`absolute -top-1 -left-1 w-4 h-4 md:w-6 md:h-6 ${s.accentColor} rounded-lg transform rotate-45 opacity-80`} />
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 md:w-6 md:h-6 ${s.accentColor} rounded-lg transform rotate-45 opacity-80`} />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Enhanced Controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 md:gap-6 z-20">
        
        {/* Play/Pause Button */}
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="bg-white/20 backdrop-blur-sm hover:bg-white/30 border-2 border-white/30 rounded-full p-2 md:p-3 transition-all duration-300 hover:scale-110 shadow-lg"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause size={16} className="text-white" /> : <Play size={16} className="text-white" />}
        </button>

        {/* Enhanced Dots Indicator */}
        <div className="flex gap-3 md:gap-4">
          {slides.map((slide, i) => (
            <button 
              key={i} 
              onClick={() => setIndex(i)}
              className={`relative rounded-full border-2 border-white transition-all duration-300 ${
                i === index 
                  ? `bg-white ${slide.accentColor.replace('bg-', 'shadow-')} shadow-lg w-8 md:w-12 scale-110` 
                  : 'bg-white/50 w-3 md:w-4 hover:bg-white/80 hover:scale-125 hover:w-5 md:hover:w-6'
              } h-3 md:h-4`} 
              aria-label={`Slide ${i+1}`}
            >
              {/* Active Dot Animation */}
              {i === index && (
                <div className="absolute inset-0 bg-white rounded-full animate-ping" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 border-2 border-white/30 rounded-full p-3 md:p-4 transition-all duration-300 hover:scale-110 hover:-translate-x-1 group/prev shadow-lg"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} className="text-white transform group-hover/prev:scale-110" />
      </button>
      
      <button 
        onClick={() => setIndex((index + 1) % slides.length)}
        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 border-2 border-white/30 rounded-full p-3 md:p-4 transition-all duration-300 hover:scale-110 hover:translate-x-1 group/next shadow-lg"
        aria-label="Next slide"
      >
        <ChevronRight size={20} className="text-white group-hover/next:scale-110" />
      </button>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/30 rounded-full overflow-hidden">
        <div 
          className={`h-full bg-white rounded-full transition-all duration-100 ${
            isPlaying ? 'w-full animate-[progress_5s_linear_infinite]' : 'w-0'
          }`}
        />
      </div>
    </div>
  )
}