// import React, { useEffect, useState } from 'react'
// import { Menu, Sun, Moon } from 'lucide-react'
// import clsx from 'clsx'

// export default function Navbar() {
//   const [open, setOpen] = useState(false)
//   const [dark, setDark] = useState(false)

//   useEffect(() => {
//     document.documentElement.classList.toggle('dark', dark)
//   }, [dark])

//   return (
//     <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/80 backdrop-blur shadow">
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-4">
//         <div className="flex items-center gap-4">
//           <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand to-brand-light text-white font-bold text-2xl grid place-items-center shadow-lg">P</div>
//           <div>
//             <h1 className="text-2xl font-extrabold bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent tracking-wider">PRECISE</h1>
//             <span className="text-sm tracking-widest text-rose-500 font-semibold">TOOLS</span>
//           </div>
//         </div>
//         <nav className={clsx("transition-all", open ? "block" : "hidden md:block")}> 
//           <ul className="md:flex gap-6 font-semibold">
//             <li><a className="py-2 inline-block hover:text-brand" href="#home">Home</a></li>
//             <li className="group relative">
//               <a className="py-2 inline-block hover:text-brand" href="#about">About Us ▾</a>
//               <div className="absolute left-0 top-full hidden group-hover:block bg-white dark:bg-slate-800 rounded-xl shadow-2xl min-w-64 p-2">
//                 {['Company Profile','Vision & Mission','Quality Policy & Objectives','Meet Our Team','Certifications'].map(i=> (
//                   <a key={i} href="#about" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">{i}</a>
//                 ))}
//               </div>
//             </li>
//             <li className="group relative">
//               <a className="py-2 inline-block hover:text-brand" href="#business">Buisness Areas ▾</a>
//               <div className="absolute left-0 top-full hidden group-hover:block bg-white dark:bg-slate-800 rounded-xl shadow-2xl min-w-72 p-2 z-50">
//                 <div className="relative group/product">
//                   <a href="#product-portfolio" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Product Portfolio ▸</a>
//                   <div className="absolute left-full top-0 hidden group-hover/product:block bg-white dark:bg-slate-800 rounded-xl shadow-xl min-w-64 p-2 ml-1">
//                     <a href="#foundry-tooling" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Foundry Tooling</a>
//                     <a href="#dies-making" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Dies Making</a>
//                     <a href="#jigs-fixtures" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Jigs & Fixtures Manufacturing</a>
//                     <a href="#prototyping" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Prototyping</a>
//                     <a href="#rubber-moulds" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Rubber Moulds Manufacturing</a>
//                   </div>
//                 </div>
//                 <div className="relative group/solutions">
//                   <a href="#our-solutions" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Our Solutions ▸</a>
//                   <div className="absolute left-full top-0 hidden group-hover/solutions:block bg-white dark:bg-slate-800 rounded-xl shadow-xl min-w-72 p-2 ml-1">
//                     <a href="#comprehensive-solution" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Comprehensive Solution</a>
//                     <a href="#engineering" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Engineering</a>
//                     <a href="#manufacturing" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Manufacturing</a>
//                     <a href="#quality-testing" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Quality & Testing</a>
//                     <a href="#technical-support" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">Technical Support & After-Sales</a>
//                   </div>
//                 </div>
//               </div>
//             </li>
//             <li><a className="py-2 inline-block hover:text-brand" href="#innovation">Innovation</a></li>
//             <li><a className="py-2 inline-block hover:text-brand" href="#clients">Clients</a></li>
//             <li><a className="py-2 inline-block hover:text-brand" href="#contact">Contact Us</a></li>
//           </ul>
//         </nav>
//         <div className="flex items-center gap-3">
//           <button aria-label="Toggle dark mode" onClick={()=>setDark(d=>!d)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
//             {dark ? <Sun size={18}/> : <Moon size={18}/>}
//           </button>
//           <button className="md:hidden p-2" onClick={()=>setOpen(o=>!o)} aria-label="Menu"><Menu /></button>
//         </div>
//       </div>
//     </header>
//   )
// }


import React, { useEffect, useState } from 'react'
import { Menu, Sun, Moon, Phone, Mail, MapPin } from 'lucide-react'
import clsx from 'clsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <>
      {/* Top Header Bar with Black Glassy Background */}
      <div className="bg-black/80 backdrop-blur-lg text-white py-3 px-4 border-b border-gray-700">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          {/* Left Side - Contact Info */}
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 md:gap-8 mb-2 md:mb-0">
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-blue-400" />
              <span className="text-sm md:text-base">(020) 66136700/01</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} className="text-green-400" />
              <span className="text-sm md:text-base">sktayade@alphaindustry.net</span>
            </div>
          </div>
          
          {/* Right Side - Address */}
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-red-400" />
            <span className="text-xs md:text-sm text-center md:text-left">
              91-143, MIL.D.C, Bhosari, Opp. to Kores Pefco Foundry, Pune-411 026
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/80 backdrop-blur shadow">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-4">
          {/* Logo on Left Side - No extra padding */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 text-white font-bold text-2xl grid place-items-center shadow-lg">P</div>
            <div>
              <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent tracking-wider">PRECISE</h1>
              <span className="text-sm tracking-widest text-rose-500 font-semibold">TOOLS</span>
            </div>
          </div>

          {/* Navigation Items on Right Side - Properly aligned to right */}
          <div className="flex items-center gap-4">
            {/* Main Navigation */}
            <nav className={clsx("transition-all", open ? "block absolute top-full left-0 right-0 bg-white dark:bg-slate-900 shadow-lg md:shadow-none md:relative" : "hidden md:block")}>
              <ul className="flex flex-col md:flex-row gap-2 md:gap-6 font-semibold">
                <li><a className="py-2 px-2 inline-block hover:text-blue-600 transition-colors" href="#home">Home</a></li>
                <li className="group relative">
                  <a className="py-2 px-2 inline-block hover:text-blue-600 transition-colors" href="#about">About Us ▾</a>
                  <div className="absolute left-0 top-full hidden group-hover:block bg-white dark:bg-slate-800 rounded-xl shadow-2xl min-w-64 p-2">
                    <a href="#company-profile" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Company Profile</a>
                    <a href="#vision-mission" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Vision & Mission</a>
                    <a href="#quality-policy" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Quality Policy & Objectives</a>
                    <a href="#team" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Meet Our Team</a>
                    <a href="#certifications" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Certifications</a>
                  </div>
                </li>
                <li className="group relative">
                  <a className="py-2 px-2 inline-block hover:text-blue-600 transition-colors" href="#business">Business Areas ▾</a>
                  <div className="absolute left-0 top-full hidden group-hover:block bg-white dark:bg-slate-800 rounded-xl shadow-2xl min-w-72 p-2 z-50">
                    <div className="relative group/product">
                      <a href="#product-portfolio" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Product Portfolio ▸</a>
                      <div className="absolute left-full top-0 hidden group-hover/product:block bg-white dark:bg-slate-800 rounded-xl shadow-xl min-w-64 p-2 ml-1">
                        <a href="#foundry-tooling" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Foundry Tooling</a>
                        <a href="#dies-making" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Dies Making</a>
                        <a href="#jigs-fixtures" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Jigs & Fixtures Manufacturing</a>
                        <a href="#prototyping" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Prototyping</a>
                        <a href="#rubber-moulds" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Rubber Moulds Manufacturing</a>
                      </div>
                    </div>
                    <div className="relative group/solutions">
                      <a href="#our-solutions" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Our Solutions ▸</a>
                      <div className="absolute left-full top-0 hidden group-hover/solutions:block bg-white dark:bg-slate-800 rounded-xl shadow-xl min-w-72 p-2 ml-1">
                        <a href="#comprehensive-solution" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Comprehensive Solution</a>
                        <a href="#engineering" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Engineering</a>
                        <a href="#manufacturing" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Manufacturing</a>
                        <a href="#quality-testing" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Quality & Testing</a>
                        <a href="#technical-support" className="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Technical Support & After-Sales</a>
                      </div>
                    </div>
                  </div>
                </li>
                <li><a className="py-2 px-2 inline-block hover:text-blue-600 transition-colors" href="#innovation">Innovation</a></li>
                <li><a className="py-2 px-2 inline-block hover:text-blue-600 transition-colors" href="#clients">Clients</a></li>
                <li><a className="py-2 px-2 inline-block hover:text-blue-600 transition-colors" href="#contact">Contact Us</a></li>
              </ul>
            </nav>

            {/* Dark Mode Toggle and Mobile Menu */}
            <div className="flex items-center gap-2">
              <button 
                aria-label="Toggle dark mode" 
                onClick={() => setDark(d => !d)} 
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button 
                className="md:hidden p-2" 
                onClick={() => setOpen(o => !o)} 
                aria-label="Menu"
              >
                <Menu />
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}