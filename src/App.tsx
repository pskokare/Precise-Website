import React from 'react'
import Navbar from './components/Navbar'
import HeroSlider from './components/HeroSlider'
import Welcome from './components/Welcome'
import Competency from './components/Competency'
import Features from './components/Features'
import ProductPortfolio from './components/ProductPortfolio'
import OurSolutions from './components/OurSolutions'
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
        <section id="about" className="scroll-mt-24 max-w-7xl mx-auto px-4 md:px-8 py-24"><Welcome /></section>
        <section className="scroll-mt-24 py-24 bg-gradient-to-br from-indigo-400 to-purple-600 text-white"><Competency /></section>
        <section className="scroll-mt-24 max-w-7xl mx-auto px-4 md:px-8 py-24"><Features /></section>
        <section id="business" className="scroll-mt-24"><ProductPortfolio /></section>
        <section className="scroll-mt-24"><OurSolutions /></section>
      </main>
      <Footer />
      <ScrollTop />
      <Particles />
    </div>
  )
}
