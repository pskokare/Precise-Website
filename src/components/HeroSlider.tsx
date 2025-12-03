
import React, { useEffect, useState } from 'react'
import { ChevronRight, ChevronLeft } from 'lucide-react'
//       {secondHalf && <span className="text-red-600"> {secondHalf}</span>}
//     </h2>
//   )
// }

// export default function HeroSlider() {
//   const [index, setIndex] = useState(0)
//   const [isPlaying, setIsPlaying] = useState(true)
//   const [imageLoaded, setImageLoaded] = useState(false)

//   useEffect(() => {
//     if (!isPlaying) return
    
//     const id = setInterval(() => setIndex(i => (i + 1) % slides.length), 5000)
//     return () => clearInterval(id)
//   }, [isPlaying])

//   const currentSlide = slides[index]

//   return (
//     <div className="relative overflow-hidden group bg-white" style={{height: 'auto', minHeight: '90vh'}}>
//       {slides.map((s, i) => (
//         <div 
//           key={i} 
//           className={`absolute inset-0 transition-opacity duration-1000 ${
//             i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
//           }`}
//         >
//           {/* Lightened Background Gradient */}
//           <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} backdrop-blur-[1px]`} />
          
//           {/* Animated Border Glow */}
//           <div className={`absolute inset-0 metallic-border opacity-30 group-hover:opacity-50 transition-all duration-500 rounded-lg`} />
          
//           {/* Content Container */}
//           <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 h-full flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8 py-8 md:py-0">
            
//             {/* Text Content - Mobile optimized */}
//             <div className="text-slate-900 md:max-w-2xl pt-8 md:pt-16 transform transition-transform duration-500 md:hover:translate-x-2 w-full md:w-auto">
//               {/* Animated Heading with Split Colors */}
//               <div className="relative mb-4 md:mb-5">
//                 <span className="relative z-10 font-extrabold group-hover:text-white transition-colors duration-300">
//                   {s.cta.label}
//                 </span>
//                 <ChevronRight size={16} className="relative z-10 transform group-hover:translate-x-2 group-hover:text-white transition-transform duration-300" />
                
//                 {/* Border Animation */}
//                 <div className="absolute inset-0 rounded-xl md:rounded-2xl border-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//               </a>
//             </div>

//             {/* Enhanced Image Container - Mobile optimized */}
//             <div className="pt-4 md:pt-12 transform transition-transform duration-500 md:hover:scale-105 w-full md:w-auto">
//               <div className="relative">
//                 {/* Main Image Container with Metallic Border */}
//                 <div className={`relative bg-white/20 backdrop-blur-sm rounded-2xl md:rounded-3xl p-3 md:p-4 lg:p-6 metallic-border shadow-xl md:shadow-2xl hover:shadow-3xl transition-all duration-500 group/image`}>
                  
//                   {/* Responsive Image */}
//                   <img
//                     src={s.local}
//                     onError={(e) => { e.currentTarget.src = s.fallback }}
//                     onLoad={() => setImageLoaded(true)}
//                     alt="slide"
//                     className={`w-full h-[250px] md:h-[400px] lg:h-[500px] object-cover rounded-xl md:rounded-2xl shadow-lg md:shadow-2xl transform md:group-hover/image:rotate-2 transition-transform duration-500 ${
//                       imageLoaded ? 'opacity-100' : 'opacity-0'
//                     }`}
//                     style={{maxWidth: '500px'}}
//                   />
                  
//                   {/* Loading Animation */}
//                   {!imageLoaded && (
//                     <div className="absolute inset-0 flex items-center justify-center">
//                       <div className="w-8 h-8 md:w-12 md:h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
//                     </div>
//                   )}
                  
//                   {/* Floating Elements */}
//                   <div className="absolute -top-2 -right-2 w-5 h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 bg-yellow-400 rounded-full animate-bounce shadow-lg flex items-center justify-center">
//                     <Sparkles size={10} className="text-white md:w-3 md:h-3" />
//                   </div>
//                   <div className="absolute -bottom-1 -left-1 w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 bg-cyan-400 rounded-full animate-pulse shadow-lg" />
//                 </div>

//                 {/* Decorative Corner Accents - Hidden on mobile */}
//                 <svg
//                   viewBox="0 0 100 100"
//                   className="absolute -top-3 -left-3 w-10 h-10 md:w-12 md:h-12 lg:w-20 lg:h-20 text-slate-300 opacity-40 pointer-events-none hidden md:block"
//                   aria-hidden="true"
//                 >
//                   <path d="M0,50 a50,50 0 0,1 50,-50 v50 z" fill="currentColor" />
//                   <path d="M50,100 a50,50 0 0,1 -50,-50 h50 z" fill="currentColor" />
//                   <circle cx="22" cy="78" r="12" stroke="currentColor" strokeWidth="8" fill="none" />
//                 </svg>
//                 <svg
//                   viewBox="0 0 100 100"
//                   className="absolute -bottom-3 -right-3 w-10 h-10 md:w-12 md:h-12 lg:w-20 lg:h-20 text-slate-300 opacity-40 pointer-events-none hidden md:block"
//                   aria-hidden="true"
//                 >
//                   <path d="M100,50 a50,50 0 0,0 -50,50 v-50 z" fill="currentColor" />
//                   <path d="M50,0 a50,50 0 0,0 50,50 h-50 z" fill="currentColor" />
//                   <circle cx="78" cy="22" r="12" stroke="currentColor" strokeWidth="8" fill="none" />
//                 </svg>
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}

//       {/* Enhanced Controls - Mobile optimized */}
//       <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 md:gap-4 lg:gap-6 z-20">
        
//         {/* Play/Pause Button */}
//         <button 
//           onClick={() => setIsPlaying(!isPlaying)}
//           className="bg-transparent backdrop-blur-sm hover:bg-white/20 border-2 border-white rounded-full p-2 md:p-3 transition-all duration-300 hover:scale-110 shadow-lg"
//           aria-label={isPlaying ? 'Pause' : 'Play'}
//         >
//           {isPlaying ? 
//             <Pause size={14} className="text-white md:w-4 md:h-4" /> : 
//             <Play size={14} className="text-white md:w-4 md:h-4" />
//           }
//         </button>

//         {/* Enhanced Dots Indicator */}
//         <div className="flex gap-2 md:gap-3 lg:gap-4">
//           {slides.map((slide, i) => (
//             <button 
//               key={i} 
//               onClick={() => setIndex(i)}
//               className={`relative rounded-full border-2 transition-all duration-300 ${
//                 i === index 
//                   ? `bg-white border-white ${slide.accentColor.replace('bg-', 'shadow-')} shadow-lg w-6 md:w-8 lg:w-12 scale-110` 
//                   : 'bg-transparent border-white/70 w-3 md:w-4 hover:bg-white/30 hover:scale-125 hover:w-4 md:hover:w-5'
//               } h-3 md:h-4`} 
//               aria-label={`Slide ${i+1}`}
//             >
//               {/* Active Dot Animation */}
//               {i === index && (
//                 <div className="absolute inset-0 bg-white rounded-full animate-ping" />
//               )}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Navigation Arrows - Mobile optimized */}
//       <button 
//         onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
//         className="absolute left-2 md:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 bg-transparent backdrop-blur-sm hover:bg-white/20 border-2 border-white rounded-full p-2 md:p-3 lg:p-4 transition-all duration-300 hover:scale-110 hover:-translate-x-1 group/prev shadow-lg"
//         aria-label="Previous slide"
//       >
//         <ChevronLeft size={16} className="text-white md:w-5 md:h-5 transform group-hover/prev:scale-110" />
//       </button>
      
//       <button 
//         onClick={() => setIndex((index + 1) % slides.length)}
//         className="absolute right-2 md:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 bg-transparent backdrop-blur-sm hover:bg-white/20 border-2 border-white rounded-full p-2 md:p-3 lg:p-4 transition-all duration-300 hover:scale-110 hover:translate-x-1 group/next shadow-lg"
//         aria-label="Next slide"
//       >
//         <ChevronRight size={16} className="text-white md:w-5 md:h-5 group-hover/next:scale-110" />
//       </button>

//       {/* Progress Bar */}
//       <div className="absolute bottom-0 left-0 w-full h-1 bg-white/30 rounded-full overflow-hidden">
//         <div 
//           className={`h-full bg-white rounded-full transition-all duration-100 ${
//             isPlaying ? 'w-full animate-[progress_5s_linear_infinite]' : 'w-0'
//           }`}
//         />
//       </div>

//       {/* Mobile Swipe Hint */}
//       <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-1 text-white/70 text-xs md:hidden">
//         <span>Swipe</span>
//         <ChevronLeft size={12} />
//         <ChevronRight size={12} />
//       </div>
//     </div>
//   )
// }



import React, { useEffect, useState } from 'react'
import { ChevronRight, ChevronLeft, Play, Pause } from 'lucide-react'

const slides = [
  {
    title: 'Precision Engineering & Manufacturing',
    text: 'Delivering high-quality tooling solutions with cutting-edge technology and decades of industry expertise.',
    cta: { label: 'Our Solutions', href: '#solutions' },
    bgImage: '/images/productgallary29.jpg',
    overlay: 'from-gray-900/80 to-gray-900/60',
    textColor: 'text-white',
    highlight: 'text-rcb-gold',
    buttonVariant: 'primary'
  },
  {
    title: 'Manufacturing Excellence',
    text: 'Trusted partner for precision tooling, dies, and manufacturing solutions across industries.',
    cta: { label: 'Our Services', href: '#services' },
    bgImage: '/images/productgallary26.jpg',
    overlay: 'from-rcb-black/90 to-rcb-red/80',
    textColor: 'text-white',
    highlight: 'text-rcb-gold',
    buttonVariant: 'secondary'
  },
  {
    title: 'Innovation & Quality',
    text: 'Transforming concepts into precision components with cutting-edge manufacturing techniques.',
    cta: { label: 'About Us', href: '#about' },
    bgImage: '/images/productgallary20.jpg',
    overlay: 'from-gray-900/80 via-rcb-red/80 to-gray-900/80',
    textColor: 'text-white',
    highlight: 'text-rcb-gold',
    buttonVariant: 'primary'
  },
]

// Component to split text into two colors
interface Slide {
  title: string;
  text: string;
  cta: {
    label: string;
    href: string;
  };
  bgImage: string;
  overlay: string;
  textColor: string;
  highlight: string;
  buttonVariant: 'primary' | 'secondary';
}

const SplitColorText = ({ 
  text, 
  highlightColor = 'text-rcb-gold', 
  baseColor = 'text-white' 
}: { 
  text: string;
  highlightColor?: string;
  baseColor?: string;
}) => {
  return (
    <h2 className={`text-3xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight ${baseColor}`}>
      {text.split(' ').map((word, i, arr) => (
        <span 
          key={i} 
          className={`inline-block transition-all duration-300 hover:scale-105 ${
            i % 3 === 1 ? highlightColor : ''
          }`}
          style={{ 
            textShadow: '0 2px 10px rgba(0,0,0,0.2)',
            transitionDelay: `${i * 50}ms`
          }}
        >
          {word}{i < arr.length - 1 ? ' ' : ''}
        </span>
      ))}
    </h2>
  );
};

const HeroSlider: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-advance slides
  useEffect(() => {
    if (!isPlaying || isHovered) return;
    
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPlaying, isHovered]);

  // Pause on hover
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // Manual navigation
  const goToSlide = (slideIndex: number) => {
    setIndex(slideIndex);
  };

  const goToNext = () => {
    setIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const goToPrev = () => {
    setIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  return (
    <div 
      className="relative overflow-hidden" 
      style={{ minHeight: '80vh' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Slides */}
      {slides.map((slide, i) => (
        <div 
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slide.bgImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            <div className={`absolute inset-0 ${slide.overlay}`} />
          </div>
          
          {/* Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
              <div className="max-w-4xl mx-auto text-center">
                {/* Title */}
                <div className="mb-6 md:mb-8">
                  <SplitColorText 
                    text={slide.title}
                    highlightColor={slide.highlight}
                    baseColor={slide.textColor}
                  />
                  <div className="w-24 h-1 bg-rcb-gold mx-auto mt-6 rounded-full" />
                </div>

                {/* Description */}
                <p className="text-base md:text-lg lg:text-xl text-gray-200 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed">
                  {slide.text}
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a
                    href={slide.cta.href}
                    className={`px-6 md:px-8 py-3 rounded-lg font-semibold text-sm md:text-base transition-all duration-300 flex items-center justify-center gap-2 ${
                      slide.buttonVariant === 'primary'
                        ? 'bg-rcb-red text-white hover:bg-rcb-red/90 hover:shadow-lg hover:shadow-rcb-red/30'
                        : 'bg-transparent border-2 border-rcb-gold text-rcb-gold hover:bg-rcb-gold/10'
                    } hover:-translate-y-1`}
                  >
                    {slide.cta.label}
                    <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href="#contact"
                    className="px-6 md:px-8 py-3 rounded-lg font-semibold text-sm md:text-base bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 hover:-translate-y-1"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === index
                  ? 'bg-rcb-gold w-8'
                  : 'bg-white/30 hover:bg-white/50 w-3'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
        <div
          className={`h-full bg-gradient-to-r from-rcb-gold to-rcb-red transition-all duration-300 ${
            isPlaying && !isHovered ? 'w-full' : 'w-0'
          }`}
          style={{
            animation: isPlaying && !isHovered ? 'progress 5s linear infinite' : 'none'
          }}
        />
      </div>
    </div>
  );
};

export default HeroSlider;