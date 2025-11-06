import React from 'react'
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

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 dark:text-slate-100">
      <div className="bg-animation" />
      <Navbar />
      <main>
        <section id="home" className="scroll-mt-24"><HeroSlider /></section>
        <section id="about" className="scroll-mt-24 max-w-7xl mx-auto px-4 md:px-8 py-24">
          <Welcome />
          <div id="vision-mission" className="scroll-mt-24"><VisionMission /></div>
          <div id="quality-policy" className="scroll-mt-24"><QualityPolicyObjectives /></div>
          <div id="team" className="scroll-mt-24"><Team /></div>
          <div id="certifications" className="scroll-mt-24"><Certification /></div>
        </section>
        <section className="scroll-mt-24 py-24 bg-gradient-to-br from-indigo-400 to-purple-600 text-white"><Competency /></section>
        <section className="scroll-mt-24 max-w-7xl mx-auto px-4 md:px-8 py-24"><Features /></section>
        <section id="business" className="scroll-mt-24"><ProductPortfolio /></section>
        <section id="our-solutions" className="scroll-mt-24"><OurSolutions /></section>
        <section id="innovation" className="scroll-mt-24"><Innovation /></section>
        <section id="clients" className="scroll-mt-24"><Clients /></section>
      </main>
      <Footer />
      <ScrollTop />
      <Particles />
    </div>
  )
}
