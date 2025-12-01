
// import React, { useEffect, useState } from 'react'
// import { ChevronRight, ChevronLeft, Play, Pause, Sparkles } from 'lucide-react'

// const slides = [
//   {
//     title: 'A proud team of experienced engineers with an innovative approach.',
//     text: 'Precise Tools has a qualified team of engineers and professionals ready to take on new industry challenges.',
//     cta: { label: 'KNOW MORE', href: '#about' },
//     local: '/images/productgallary29.jpg',
//     fallback: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&q=80',
//     gradient: 'from-blue-500/25 to-purple-500/20',
//     borderColor: 'border-blue-400',
//     accentColor: 'bg-blue-500',
//     buttonHover: 'hover:bg-blue-500'
//   },
//   {
//     title: 'Your partner in manufacturing of foundry tooling, dies and fixtures.',
//     text: 'Precise Tools has consistently embraced innovation to provide reliable services to a wide range of industries.',
//     cta: { label: 'KNOW MORE', href: '#business' },
//     local: '/images/productgallary26.jpg',
//     fallback: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=1000&q=80',
//     gradient: 'from-emerald-500/25 to-cyan-500/20',
//     borderColor: 'border-emerald-400',
//     accentColor: 'bg-emerald-500',
//     buttonHover: 'hover:bg-emerald-500'
//   },
//   {
//     title: 'Precise, reliable and agile tooling solutions.',
//     text: 'For over the past decades, Precise Tools has been able to provide reliable tooling solutions with state-of-art technology.',
//     cta: { label: 'KNOW MORE', href: '#our-solutions' },
//     local: '/images/productgallary20.jpg',
//     fallback: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1000&q=80',
//     gradient: 'from-orange-500/25 to-red-500/20',
//     borderColor: 'border-orange-400',
//     accentColor: 'bg-orange-500',
//     buttonHover: 'hover:bg-orange-500'
//   },
// ]

// // Component to split text into two colors
// const SplitColorText = ({ text }: { text: string }) => {
//   const words = text.split(' ')
//   const halfLength = Math.ceil(words.length / 2)
//   const firstHalf = words.slice(0, halfLength).join(' ')
//   const secondHalf = words.slice(halfLength).join(' ')

//   return (
//     <h2 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
//       <span className="text-black">{firstHalf}</span>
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
//                 <SplitColorText text={s.title} />
//                 {/* Subtle Underline */}
//                 <div className="absolute -bottom-2 md:-bottom-3 left-0 w-0 h-1 bg-gradient-to-r from-black to-red-600 md:group-hover:w-full transition-all duration-700 rounded-full" />
//               </div>

//               {/* Description with Glass Effect - Mobile optimized */}
//               <p className="text-sm md:text-base lg:text-lg xl:text-xl leading-relaxed mb-6 md:mb-8 bg-white/75 backdrop-blur-sm p-3 md:p-4 lg:p-6 rounded-xl md:rounded-2xl border border-slate-200 md:hover:border-slate-300 shadow-sm md:shadow transition-all duration-300 text-slate-700 max-w-2xl">
//                 {s.text}
//               </p>

//               {/* Enhanced CTA Button - Border Only */}
//               <a 
//                 href={s.cta.href} 
//                 className="group relative inline-flex items-center gap-2 md:gap-3 px-6 md:px-8 lg:px-10 py-2 md:py-3 lg:py-4 rounded-xl md:rounded-2xl font-bold text-sm md:text-base lg:text-lg bg-transparent text-gray-900 border-2 border-gray-900 shadow-lg md:shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden w-full md:w-auto justify-center"
//               >
//                 {/* Hover Background Effect */}
//                 <div className={`absolute inset-0 ${s.accentColor} transform scale-0 group-hover:scale-100 transition-transform duration-300`} />
                
//                 {/* Text and Icon */}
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
    title: 'A proud team of experienced engineers with an innovative approach.',
    text: 'Precise Tools has a qualified team of engineers and professionals ready to take on new industry challenges.',
    cta: { label: 'KNOW MORE', href: '#about' },
    accentColor: 'bg-blue-500',
    buttonHover: 'hover:bg-blue-500'
  },
  {
    title: 'Your partner in manufacturing of foundry tooling, dies and fixtures.',
    text: 'Precise Tools has consistently embraced innovation to provide reliable services to a wide range of industries.',
    cta: { label: 'KNOW MORE', href: '#business' },
    accentColor: 'bg-emerald-500',
    buttonHover: 'hover:bg-emerald-500'
  },
  {
    title: 'Precise, reliable and agile tooling solutions.',
    text: 'For over the past decades, Precise Tools has been able to provide reliable tooling solutions with state-of-art technology.',
    cta: { label: 'KNOW MORE', href: '#our-solutions' },
    accentColor: 'bg-orange-500',
    buttonHover: 'hover:bg-orange-500'
  },
]

// Component to split text into two colors
const SplitColorText = ({ text }: { text: string }) => {
  const words = text.split(' ')
  const halfLength = Math.ceil(words.length / 2)
  const firstHalf = words.slice(0, halfLength).join(' ')
  const secondHalf = words.slice(halfLength).join(' ')

  return (
    <h2 className="text-2xl md:text-4xl font-extrabold leading-tight tracking-tight">
      <span className="text-white">{firstHalf}</span>
      {secondHalf && <span className="text-red-400"> {secondHalf}</span>}
    </h2>
  )
}

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return
    
    const id = setInterval(() => setIndex(i => (i + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [isPlaying])

  const currentSlide = slides[index]

  return (
    <div className="relative overflow-hidden group bg-black" style={{height: 'auto', minHeight: '90vh'}}>
      {slides.map((s, i) => (
        <div 
          key={i} 
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Video Background Only */}
          <div className="absolute inset-0 overflow-hidden">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/images/video1.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          
          {/* Content Container */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 h-full flex items-center justify-center py-8 md:py-0">
            
            {/* Text Content - Centered with better visibility */}
            <div className="text-white max-w-3xl text-center pt-8 md:pt-16 transform transition-transform duration-500">
              {/* Animated Heading with Split Colors */}
              <div className="relative mb-4 md:mb-5">
                <SplitColorText text={s.title} />
                {/* Subtle Underline */}
                <div className="absolute -bottom-2 md:-bottom-3 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-white to-red-400 md:group-hover:w-full transition-all duration-700 rounded-full" />
              </div>

              {/* Description with Better Visibility */}
              <p className="text-sm md:text-base lg:text-lg leading-relaxed mb-6 md:mb-8 bg-black/60 backdrop-blur-sm p-4 md:p-6 rounded-xl md:rounded-2xl border border-white/20 shadow-lg transition-all duration-300 text-white max-w-2xl mx-auto">
                {s.text}
              </p>

              {/* Enhanced CTA Button */}
              <a 
                href={s.cta.href} 
                className="group relative inline-flex items-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl font-bold text-sm md:text-base bg-white text-gray-900 border-2 border-white shadow-lg md:shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden mx-auto"
              >
                {/* Hover Background Effect */}
                <div className={`absolute inset-0 ${s.accentColor} transform scale-0 group-hover:scale-100 transition-transform duration-300`} />
                
                {/* Text and Icon */}
                <span className="relative z-10 font-extrabold group-hover:text-white transition-colors duration-300">
                  {s.cta.label}
                </span>
                <ChevronRight size={16} className="relative z-10 transform group-hover:translate-x-2 group-hover:text-white transition-transform duration-300" />
                
                {/* Border Animation */}
                <div className="absolute inset-0 rounded-xl md:rounded-2xl border-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Enhanced Controls */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 md:gap-4 lg:gap-6 z-20">
        
        {/* Play/Pause Button */}
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="bg-black/50 backdrop-blur-sm hover:bg-black/70 border-2 border-white rounded-full p-2 md:p-3 transition-all duration-300 hover:scale-110 shadow-lg"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? 
            <Pause size={14} className="text-white md:w-4 md:h-4" /> : 
            <Play size={14} className="text-white md:w-4 md:h-4" />
          }
        </button>

        {/* Enhanced Dots Indicator */}
        <div className="flex gap-2 md:gap-3 lg:gap-4">
          {slides.map((slide, i) => (
            <button 
              key={i} 
              onClick={() => setIndex(i)}
              className={`relative rounded-full border-2 transition-all duration-300 ${
                i === index 
                  ? `bg-white border-white ${slide.accentColor.replace('bg-', 'shadow-')} shadow-lg w-6 md:w-8 lg:w-10 scale-110` 
                  : 'bg-transparent border-white/70 w-3 md:w-4 hover:bg-white/50 hover:scale-125 hover:w-4 md:hover:w-5'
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
        className="absolute left-2 md:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 bg-black/50 backdrop-blur-sm hover:bg-black/70 border-2 border-white rounded-full p-2 md:p-3 lg:p-4 transition-all duration-300 hover:scale-110 hover:-translate-x-1 group/prev shadow-lg"
        aria-label="Previous slide"
      >
        <ChevronLeft size={16} className="text-white md:w-5 md:h-5 transform group-hover/prev:scale-110" />
      </button>
      
      <button 
        onClick={() => setIndex((index + 1) % slides.length)}
        className="absolute right-2 md:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 bg-black/50 backdrop-blur-sm hover:bg-black/70 border-2 border-white rounded-full p-2 md:p-3 lg:p-4 transition-all duration-300 hover:scale-110 hover:translate-x-1 group/next shadow-lg"
        aria-label="Next slide"
      >
        <ChevronRight size={16} className="text-white md:w-5 md:h-5 group-hover/next:scale-110" />
      </button>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/30 rounded-full overflow-hidden">
        <div 
          className={`h-full bg-white rounded-full transition-all duration-100 ${
            isPlaying ? 'w-full animate-[progress_5s_linear_infinite]' : 'w-0'
          }`}
        />
      </div>

      {/* Mobile Swipe Hint */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-1 text-white/70 text-xs md:hidden">
        <span>Swipe</span>
        <ChevronLeft size={12} />
        <ChevronRight size={12} />
      </div>
    </div>
  )
}