

// import React, { useEffect, useState } from 'react'
// import Navbar from './components/Navbar'
// import HeroSlider from './components/HeroSlider'
// import Welcome from './components/Welcome'
// import VisionMission from './components/VisionMission'
// import QualityPolicyObjectives from './components/QualityPolicyObjectives'
// import Team from './components/Team'
// import Certification from './components/Certification'
// import Competency from './components/Competency'
// import Features from './components/Features'
// import ProductPortfolio from './components/ProductPortfolio'
// import OurSolutions from './components/OurSolutions'
// import Innovation from './components/Innovation'
// import Clients from './components/Clients'
// import Footer from './components/Footer'
// import ScrollTop from './components/ScrollTop'
// import Particles from './components/Particles'
// import Gallery from './components/Gallery'
// import { Phone, Factory, X, AlertCircle, Sparkles } from 'lucide-react'

// export default function App() {
//   const [isGallery, setIsGallery] = useState<boolean>(typeof window !== 'undefined' && window.location.hash === '#/gallery')
//   const [showGalleryAlert, setShowGalleryAlert] = useState(false)
//   const [hasInteracted, setHasInteracted] = useState(false)

//   useEffect(() => {
//     const onHashChange = () => setIsGallery(window.location.hash === '#/gallery')
//     window.addEventListener('hashchange', onHashChange)
    
//     // Show alert after 8 seconds on first visit
//     const timer = setTimeout(() => {
//       const hasSeenAlert = localStorage.getItem('hasSeenGalleryAlert')
//       if (!hasSeenAlert && !hasInteracted) {
//         setShowGalleryAlert(true)
//       }
//     }, 8000)

//     return () => {
//       window.removeEventListener('hashchange', onHashChange)
//       clearTimeout(timer)
//     }
//   }, [hasInteracted])

//   // Track user interaction to avoid showing alert if user is actively browsing
//   useEffect(() => {
//     const handleUserInteraction = () => {
//       setHasInteracted(true)
//     }
    
//     window.addEventListener('scroll', handleUserInteraction, { once: true })
//     window.addEventListener('click', handleUserInteraction, { once: true })
    
//     return () => {
//       window.removeEventListener('scroll', handleUserInteraction)
//       window.removeEventListener('click', handleUserInteraction)
//     }
//   }, [])

//   if (isGallery) {
//     return (
//       <div className="min-h-screen text-gray-800 overflow-hidden">
//         <Gallery />
//         <Footer />
//       </div>
//     )
//   }

//   const handleCloseAlert = () => {
//     setShowGalleryAlert(false)
//     localStorage.setItem('hasSeenGalleryAlert', 'true')
//   }

//   const handleViewGallery = () => {
//     setShowGalleryAlert(false)
//     localStorage.setItem('hasSeenGalleryAlert', 'true')
//     window.open('/#/gallery', '_blank')
//   }

//   return (
//     <div className="min-h-screen text-gray-800 overflow-hidden">
//       <div className="bg-animation" />
//       <Navbar />
//       <main className="relative">
//         <section id="home" className="scroll-mt-20 animate-fadeIn">
//           <HeroSlider />
//         </section>
//         <div className="mx-auto max-w-7xl my-1">
//         <div className="h-px w-[90%] mx-auto bg-black/10" /></div>
//         <section id="about" className="scroll-mt-20 bg-white/80 backdrop-blur-sm mx-4 md:mx-auto max-w-7xl rounded-2xl px-4 md:px-8 py-8 animate-fadeIn">
//           <Welcome />
//           <div className="my-1"><div className="h-px w-full bg-black/10" /></div>
//           <div id="vision-mission" className="scroll-mt-20 mt-1"><VisionMission /></div>
//           <div className="my-2"><div className="h-px w-full bg-black/10" /></div>
//           <div id="quality-policy" className="scroll-mt-20 mt-2"><QualityPolicyObjectives /></div>
//           <div id="team" className="scroll-mt-20 mt-8 bg-transparent backdrop-blur-none"><Team /></div>
//           <div id="certifications" className="scroll-mt-16 mt-10"><Certification /></div>
//         </section>
//         <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
//         <section className="scroll-mt-20 py-8 bg-white/80 backdrop-blur-sm animate-fadeIn">
//           <div className="max-w-7xl mx-auto px-4 md:px-8">
//             <Competency />
//           </div>
//         </section>
//         <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
//         <section className="scroll-mt-20 bg-white/80 backdrop-blur-sm mx-4 md:mx-auto max-w-7xl rounded-2xl px-4 md:px-8 py-8 animate-fadeIn">
//           <Features />
//         </section>
//         <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
//         <section id="business" className="scroll-mt-20 bg-white/80 backdrop-blur-sm py-6 animate-fadeIn">
//           <div className="max-w-7xl mx-auto px-4 md:px-8">
//             <ProductPortfolio />
//           </div>
//         </section>
//         <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
//         <section id="our-solutions" className="scroll-mt-20 bg-transparent backdrop-blur-none mx-4 md:mx-auto max-w-7xl rounded-2xl px-4 md:px-8 py-6 animate-fadeIn">
//           <OurSolutions />
//         </section>
//         <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
//         <section id="innovation" className="scroll-mt-20 bg-transparent backdrop-blur-none py-6 animate-fadeIn">
//           <div className="max-w-7xl mx-auto px-4 md:px-8">
//             <Innovation />
//           </div>
//         </section>
//         <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
//         <section id="clients" className="scroll-mt-20 bg-transparent backdrop-blur-none mx-4 md:mx-auto max-w-7xl rounded-2xl px-4 md:px-8 py-6 animate-fadeIn">
//           <Clients />
//         </section>
//         <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
//       </main>

//       {/* Gallery Alert Modal */}
//       {showGalleryAlert && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
//           {/* Backdrop */}
//           <div 
//             className="absolute inset-0 bg-black/50 backdrop-blur-sm"
//             onClick={handleCloseAlert}
//           />
          
//           {/* Alert Card */}
//           <div className="relative bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-6 mx-auto max-w-md w-full shadow-2xl border border-blue-200 dark:border-blue-800 animate-scaleIn">
//             {/* Header */}
//             <div className="flex items-center gap-3 mb-4">
//               <div className="flex items-center justify-center w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full">
//                 <Sparkles className="text-blue-600 dark:text-blue-400" size={20} />
//               </div>
//               <div className="flex-1">
//                 <h3 className="text-lg font-bold text-gray-900 dark:text-white">
//                   Discover Our Work!
//                 </h3>
//                 <p className="text-sm text-blue-600 dark:text-blue-400">
//                   Explore our product gallery
//                 </p>
//               </div>
//               <button 
//                 onClick={handleCloseAlert}
//                 className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-slate-700"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             {/* Content */}
//             <div className="mb-6">
//               <p className="text-gray-600 dark:text-gray-300 mb-3">
//                 Take a visual tour of our manufacturing capabilities and see real examples of:
//               </p>
//               <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
//                 <li>• Foundry Patterns & Tooling</li>
//                 <li>• GDC/PDC Dies & Molds</li>
//                 <li>• Precision Engineering Solutions</li>
//                 <li>• Quality Manufacturing Processes</li>
//               </ul>
//             </div>

//             {/* Actions */}
//             <div className="flex gap-3">
//               <button
//                 onClick={handleCloseAlert}
//                 className="flex-1 px-4 py-2.5 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-200 font-medium"
//               >
//                 Continue Browsing
//               </button>
//               <button
//                 onClick={handleViewGallery}
//                 className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
//               >
//                 View Gallery
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
      
//       {/* Enhanced Floating Gallery Button */}
//       <div className="fixed bottom-40 right-3 z-50 group">
//         {/* Animated Attention Ring */}
//         <div className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping opacity-60"></div>
//         <div className="absolute inset-0 rounded-full border-2 border-blue-300 animate-pulse"></div>
     
//         <a
//           href="/#/gallery"
//           target="_blank"
//           rel="noopener"
//           className="flex items-center justify-center h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-110 group-hover:animate-none relative z-20"
//           aria-label="Explore Our Product Gallery"
//           title="🎯 Click to see our manufacturing gallery!"
//           onClick={() => localStorage.setItem('hasSeenGalleryAlert', 'true')}
//         >
//           <Factory size={20} />
//         </a>

//         {/* Hover Tooltip */}
//         <div className="absolute right-14 bottom-1/2 translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-30">
//           🏭 Explore Our Products
//           <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
//         </div>
//       </div>

//       {/* Floating Call Button */}
//       <a
//         href="tel:+91-9579153784"
//         className="fixed bottom-24 right-3 z-50 flex items-center justify-center h-12 w-12 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
//         aria-label="Call +91-9579153784"
//       >
//         <Phone size={20} className="animate-pulse" />
//       </a>

//       <Footer />
//       <ScrollTop />
//       <Particles />
//     </div>
//   )
// }


import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import HeroSlider from './components/HeroSlider'
import Welcome from './components/Welcome'
import VisionMission from './components/VisionMission'
import QualityPolicyObjectives from './components/QualityPolicyObjectives'
import Team from './components/Team'
import Certification from './components/Certification'
import Competency from './components/Competency'
import Features from './components/Features'
import ProductPortfolio from './components/ProductPortfolio'
import OurSolutions from './components/OurSolutions'
import Innovation from './components/Innovation'
import Clients from './components/Clients'
import Footer from './components/Footer'
import ScrollTop from './components/ScrollTop'
import Particles from './components/Particles'
import Gallery from './components/Gallery'
import { Phone, Factory, X, AlertCircle, Sparkles } from 'lucide-react'

export default function App() {
  const [isGallery, setIsGallery] = useState<boolean>(typeof window !== 'undefined' && window.location.hash === '#/gallery')
  const [showGalleryAlert, setShowGalleryAlert] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)

  useEffect(() => {
    const onHashChange = () => setIsGallery(window.location.hash === '#/gallery')
    window.addEventListener('hashchange', onHashChange)
    
    // Show alert after 8 seconds on first visit
    const timer = setTimeout(() => {
      const hasSeenAlert = localStorage.getItem('hasSeenGalleryAlert')
      if (!hasSeenAlert && !hasInteracted) {
        setShowGalleryAlert(true)
      }
    }, 8000)

    return () => {
      window.removeEventListener('hashchange', onHashChange)
      clearTimeout(timer)
    }
  }, [hasInteracted])

  // Track user interaction to avoid showing alert if user is actively browsing
  useEffect(() => {
    const handleUserInteraction = () => {
      setHasInteracted(true)
    }
    
    window.addEventListener('scroll', handleUserInteraction, { once: true })
    window.addEventListener('click', handleUserInteraction, { once: true })
    
    return () => {
      window.removeEventListener('scroll', handleUserInteraction)
      window.removeEventListener('click', handleUserInteraction)
    }
  }, [])

  if (isGallery) {
    return (
      <div className="min-h-screen text-gray-800 overflow-hidden">
        <Gallery />
        <Footer />
      </div>
    )
  }

  const handleCloseAlert = () => {
    setShowGalleryAlert(false)
    localStorage.setItem('hasSeenGalleryAlert', 'true')
  }

  const handleViewGallery = () => {
    setShowGalleryAlert(false)
    localStorage.setItem('hasSeenGalleryAlert', 'true')
    window.open('/#/gallery', '_blank')
  }

  return (
    <div className="min-h-screen text-gray-800 overflow-hidden">
      <div className="bg-animation" />
      <Navbar />
      <main className="relative w-full">
        <section id="home" className="scroll-mt-20 animate-fadeIn w-full">
          <HeroSlider />
        </section>
        
        <div className="w-full my-1">
          <div className="h-px w-full bg-black/10" />
        </div>

        <section id="about" className="scroll-mt-20 bg-white/80 backdrop-blur-sm w-full px-4 md:px-8 py-8 animate-fadeIn">
          <Welcome />
          <div className="my-1">
            <div className="h-px w-full bg-black/10" />
          </div>
          <div id="vision-mission" className="scroll-mt-20 mt-1 w-full">
            <VisionMission />
          </div>
          <div className="my-2">
            <div className="h-px w-full bg-black/10" />
          </div>
          <div id="quality-policy" className="scroll-mt-20 mt-2 w-full">
            <QualityPolicyObjectives />
          </div>
          <div id="team" className="scroll-mt-20 mt-8 bg-transparent backdrop-blur-none w-full">
            <Team />
          </div>
          <div id="certifications" className="scroll-mt-16 mt-10 w-full">
            <Certification />
          </div>
        </section>

        <div className="w-full my-1">
          <div className="h-px w-full bg-black/10" />
        </div>

        <section className="scroll-mt-20 py-8 bg-white/80 backdrop-blur-sm animate-fadeIn w-full">
          <div className="w-full px-4 md:px-8">
            <Competency />
          </div>
        </section>

        <div className="w-full my-1">
          <div className="h-px w-full bg-black/10" />
        </div>

        <section className="scroll-mt-20 bg-white/80 backdrop-blur-sm w-full px-4 md:px-8 py-8 animate-fadeIn">
          <Features />
        </section>

        <div className="w-full my-1">
          <div className="h-px w-full bg-black/10" />
        </div>

        <section id="business" className="scroll-mt-20 bg-white/80 backdrop-blur-sm py-6 animate-fadeIn w-full">
          <div className="w-full px-4 md:px-8">
            <ProductPortfolio />
          </div>
        </section>

        <div className="w-full my-1">
          <div className="h-px w-full bg-black/10" />
        </div>

        <section id="our-solutions" className="scroll-mt-20 bg-transparent backdrop-blur-none w-full px-4 md:px-8 py-6 animate-fadeIn">
          <OurSolutions />
        </section>

        <div className="w-full my-1">
          <div className="h-px w-full bg-black/10" />
        </div>

        <section id="innovation" className="scroll-mt-20 bg-transparent backdrop-blur-none py-6 animate-fadeIn w-full">
          <div className="w-full px-4 md:px-8">
            <Innovation />
          </div>
        </section>

        <div className="w-full my-1">
          <div className="h-px w-full bg-black/10" />
        </div>

        <section id="clients" className="scroll-mt-20 bg-transparent backdrop-blur-none w-full px-4 md:px-8 py-6 animate-fadeIn">
          <Clients />
        </section>

        <div className="w-full my-1">
          <div className="h-px w-full bg-black/10" />
        </div>
      </main>

      {/* Gallery Alert Modal */}
      {showGalleryAlert && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleCloseAlert}
          />
          
          {/* Alert Card */}
          <div className="relative bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-6 mx-auto max-w-md w-full shadow-2xl border border-blue-200 dark:border-blue-800 animate-scaleIn">
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full">
                <Sparkles className="text-blue-600 dark:text-blue-400" size={20} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Discover Our Work!
                </h3>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  Explore our product gallery
                </p>
              </div>
              <button 
                onClick={handleCloseAlert}
                className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="mb-6">
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                Take a visual tour of our manufacturing capabilities and see real examples of:
              </p>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• Foundry Patterns & Tooling</li>
                <li>• GDC/PDC Dies & Molds</li>
                <li>• Precision Engineering Solutions</li>
                <li>• Quality Manufacturing Processes</li>
              </ul>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleCloseAlert}
                className="flex-1 px-4 py-2.5 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-200 font-medium"
              >
                Continue Browsing
              </button>
              <button
                onClick={handleViewGallery}
                className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                View Gallery
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Enhanced Floating Gallery Button */}
      <div className="fixed bottom-40 right-3 z-50 group">
        {/* Animated Attention Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping opacity-60"></div>
        <div className="absolute inset-0 rounded-full border-2 border-blue-300 animate-pulse"></div>
     
        <a
          href="/#/gallery"
          target="_blank"
          rel="noopener"
          className="flex items-center justify-center h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-110 group-hover:animate-none relative z-20"
          aria-label="Explore Our Product Gallery"
          title="🎯 Click to see our manufacturing gallery!"
          onClick={() => localStorage.setItem('hasSeenGalleryAlert', 'true')}
        >
          <Factory size={20} />
        </a>

        {/* Hover Tooltip */}
        <div className="absolute right-14 bottom-1/2 translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-30">
          🏭 Explore Our Products
          <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
        </div>
      </div>

      {/* Floating Call Button */}
      <a
        href="tel:+91-9579153784"
        className="fixed bottom-24 right-3 z-50 flex items-center justify-center h-12 w-12 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
        aria-label="Call +91-9579153784"
      >
        <Phone size={20} className="animate-pulse" />
      </a>

      <Footer />
      <ScrollTop />
      <Particles />
    </div>
  )
}