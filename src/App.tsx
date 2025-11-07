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

export default function App() {
  const [isGallery, setIsGallery] = useState<boolean>(typeof window !== 'undefined' && window.location.hash === '#/gallery')

  useEffect(() => {
    const onHashChange = () => setIsGallery(window.location.hash === '#/gallery')
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  if (isGallery) {
    return (
      <div className="min-h-screen text-gray-800 overflow-hidden">
        <Gallery />
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen text-gray-800 overflow-hidden">
      <div className="bg-animation" />
      <Navbar />
      <main className="relative">
        <section id="home" className="scroll-mt-20 animate-fadeIn">
          <HeroSlider />
        </section>
        <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
        <section id="about" className="scroll-mt-20 bg-white/80 backdrop-blur-sm mx-4 md:mx-auto max-w-7xl rounded-2xl px-4 md:px-8 py-8 animate-fadeIn">
          <Welcome />
          <div className="my-2"><div className="h-px w-full bg-black/10" /></div>
          <div id="vision-mission" className="scroll-mt-20 mt-2"><VisionMission /></div>
          <div className="my-2"><div className="h-px w-full bg-black/10" /></div>
          <div id="quality-policy" className="scroll-mt-20 mt-2"><QualityPolicyObjectives /></div>
          <div id="team" className="scroll-mt-20 mt-8 bg-transparent backdrop-blur-none"><Team /></div>
          <div id="certifications" className="scroll-mt-16 mt-10"><Certification /></div>
        </section>
        <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
        <section className="scroll-mt-20 py-8 bg-white/80 backdrop-blur-sm animate-fadeIn">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <Competency />
          </div>
        </section>
        <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
        <section className="scroll-mt-20 bg-white/80 backdrop-blur-sm mx-4 md:mx-auto max-w-7xl rounded-2xl px-4 md:px-8 py-8 animate-fadeIn">
          <Features />
        </section>
        <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
        <section id="business" className="scroll-mt-20 bg-white/80 backdrop-blur-sm py-6 animate-fadeIn">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <ProductPortfolio />
          </div>
        </section>
        <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
        <section id="our-solutions" className="scroll-mt-20 bg-transparent backdrop-blur-none mx-4 md:mx-auto max-w-7xl rounded-2xl px-4 md:px-8 py-6 animate-fadeIn">
          <OurSolutions />
        </section>
        <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
        <section id="innovation" className="scroll-mt-20 bg-transparent backdrop-blur-none py-6 animate-fadeIn">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <Innovation />
          </div>
        </section>
        <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
        <section id="clients" className="scroll-mt-20 bg-transparent backdrop-blur-none mx-4 md:mx-auto max-w-7xl rounded-2xl px-4 md:px-8 py-6 animate-fadeIn">
          <Clients />
        </section>
        <div className="mx-auto max-w-7xl my-1"><div className="h-px w-[90%] mx-auto bg-black/10" /></div>
      </main>
      {/* Floating Gallery Button - fixed and visible during scroll */}
      <a
        href="/#/gallery"
        target="_blank"
        rel="noopener"
        className="fixed bottom-24 right-3 z-50 flex items-center justify-center h-28 w-10 bg-white border border-green-500 text-green-700 rounded-full shadow hover:bg-green-50 transition-colors [writing-mode:vertical-rl] transform rotate-180 text-sm font-semibold"
        aria-label="Open Gallery in new tab"
      >
        Gallery
      </a>
      <Footer />
      <ScrollTop />
      <Particles />
    </div>
  )
}
