import React, { useEffect, useState } from 'react'
import { Menu, Sun, Moon } from 'lucide-react'
import clsx from 'clsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/80 backdrop-blur shadow">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand to-brand-light text-white font-bold text-2xl grid place-items-center shadow-lg">P</div>
          <div>
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent tracking-wider">PRECISE</h1>
            <span className="text-sm tracking-widest text-rose-500 font-semibold">TOOLS</span>
          </div>
        </div>
        <nav className={clsx("transition-all", open ? "block" : "hidden md:block")}> 
          <ul className="md:flex gap-6 font-semibold">
            <li><a className="py-2 inline-block hover:text-brand" href="#home">Home</a></li>
            <li className="group relative">
              <a className="py-2 inline-block hover:text-brand" href="#about">About Us ▾</a>
              <div className="absolute left-0 top-full hidden group-hover:block bg-white dark:bg-slate-800 rounded-xl shadow-2xl min-w-64 p-2">
                {['Company Profile','Vision & Mission','Quality Policy & Objectives','Meet Our Team','Certifications'].map(i=> (
                  <a key={i} href="#about" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">{i}</a>
                ))}
              </div>
            </li>
            <li className="group relative">
              <a className="py-2 inline-block hover:text-brand" href="#business">Business Areas ▾</a>
              <div className="absolute left-0 top-full hidden group-hover:block bg-white dark:bg-slate-800 rounded-xl shadow-2xl min-w-72 p-2 z-50">
                <div className="relative group/product">
                  <a href="#product-portfolio" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Product Portfolio ▸</a>
                  <div className="absolute left-full top-0 hidden group-hover/product:block bg-white dark:bg-slate-800 rounded-xl shadow-xl min-w-64 p-2 ml-1">
                    <a href="#foundry-tooling" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Foundry Tooling</a>
                    <a href="#dies-making" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Dies Making</a>
                    <a href="#jigs-fixtures" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Jigs & Fixtures Manufacturing</a>
                    <a href="#prototyping" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Prototyping</a>
                    <a href="#rubber-moulds" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Rubber Moulds Manufacturing</a>
                  </div>
                </div>
                <div className="relative group/solutions">
                  <a href="#our-solutions" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Our Solutions ▸</a>
                  <div className="absolute left-full top-0 hidden group-hover/solutions:block bg-white dark:bg-slate-800 rounded-xl shadow-xl min-w-72 p-2 ml-1">
                    <a href="#comprehensive-solution" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Comprehensive Solution</a>
                    <a href="#engineering" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Engineering</a>
                    <a href="#manufacturing" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Manufacturing</a>
                    <a href="#quality-testing" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Quality & Testing</a>
                    <a href="#technical-support" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Technical Support & After-Sales</a>
                  </div>
                </div>
              </div>
            </li>
            <li><a className="py-2 inline-block hover:text-brand" href="#innovation">Innovation</a></li>
            <li><a className="py-2 inline-block hover:text-brand" href="#clients">Clients</a></li>
            <li><a className="py-2 inline-block hover:text-brand" href="#contact">Contact Us</a></li>
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <button aria-label="Toggle dark mode" onClick={()=>setDark(d=>!d)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
            {dark ? <Sun size={18}/> : <Moon size={18}/>}
          </button>
          <button className="md:hidden p-2" onClick={()=>setOpen(o=>!o)} aria-label="Menu"><Menu /></button>
        </div>
      </div>
    </header>
  )
}
