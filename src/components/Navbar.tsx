
import React, { useEffect, useRef, useState } from 'react'
import { Menu, Sun, Moon, Phone, Mail, MapPin } from 'lucide-react'
import clsx from 'clsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [currentSection, setCurrentSection] = useState<string>('home')
  const fixedWrapRef = useRef<HTMLDivElement | null>(null)
  const [navHeight, setNavHeight] = useState<number>(0)

  const handleLinkClick = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setOpen(false)
      setActiveDropdown(null)
    }
  }

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    const ids = ['home','about','business','our-solutions','innovation','clients','contact']
    const sections = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    const handler = () => {
      let best: { id: string; top: number } | null = null
      sections.forEach(sec => {
        const rect = sec.getBoundingClientRect()
        const top = Math.abs(rect.top - 120)
        if (!best || top < best.top) best = { id: sec.id, top }
      })
      if (best) setCurrentSection(best.id)
    }
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const updateHeight = () => {
      if (fixedWrapRef.current) {
        setNavHeight(fixedWrapRef.current.getBoundingClientRect().height)
      }
    }
    updateHeight()
    window.addEventListener('resize', updateHeight)
    return () => window.removeEventListener('resize', updateHeight)
  }, [])

  return (
    <>
      {/* Fixed Wrapper: keeps top contact bar + main nav pinned */}
      <div ref={fixedWrapRef} className="fixed top-0 left-0 right-0 z-50">
        {/* Top Header Bar with Glassy Background - REDUCED HEIGHT */}
        <div className="bg-gradient-to-r from-slate-200/70 via-blue-100/60 to-slate-200/70 backdrop-blur-md text-gray-900 py-1 px-4 border-b border-gray-300">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
            {/* Left Side - Contact Info */}
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 md:gap-6 mb-1 md:mb-0">
              <div className="flex items-center gap-2 hover:text-blue-600 transition-colors duration-300">
                <Phone size={14} className="text-blue-600" />
                <span className="text-xs md:text-sm font-medium">+91-9579153784</span>
              </div>
              <div className="flex items-center gap-2 hover:text-green-600 transition-colors duration-300">
                <Mail size={14} className="text-green-600" />
                <span className="text-xs md:text-sm font-medium">precisetoolsdevp@gmail.com</span>
              </div>
            </div>
            
            {/* Right Side - Address */}
            <div className="flex items-center gap-2 hover:text-red-600 transition-colors duration-300">
              <MapPin size={14} className="text-red-600" />
              <span className="text-xs md:text-sm text-center md:text-left font-medium">
               S. NO. 4A/15B/4C,F- B-304, VASTUPLAZA, KHED, SATARA , MAHARASHTRA – 415002 
              </span>
            </div>
          </div>
        </div>

        {/* Main Navbar - REDUCED HEIGHT */}
        <header className="bg-gradient-to-r from-[#0b1f3a] via-[#0e2a57] to-[#0b1f3a] text-white backdrop-blur-sm shadow-md relative z-30">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-2">
            {/* Logo on Left Side - REDUCED SIZE */}
            <a href="#home" className="flex items-center gap-2 transition-transform duration-300 hover:scale-105">
              <img
                src="/images/preciselogo.jpg"
                alt="Precise Logo"
                className="h-10 md:h-12 w-auto object-contain bg-white p-1 rounded-lg shadow-md gradient-border"
                loading="lazy"
              />
            </a>

            {/* Navigation Items on Right Side - Properly aligned to right */}
            <div className="flex items-center gap-3">
              {/* Main Navigation */}
              <nav className={clsx("transition-all duration-300", 
                open ? "block absolute top-full left-0 right-0 bg-[#0b1f3a] text-white shadow-lg border-t border-gray-200 md:shadow-none md:relative" : "hidden md:block")}>
                <ul className="flex flex-col md:flex-row gap-1 md:gap-4 font-medium text-white p-2 md:p-0">
                  <li>
                    <a onClick={handleLinkClick} className={clsx("nav-link py-2 md:py-1 px-3 inline-block relative hover:text-blue-600 transition-all duration-300 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-blue-600 before:transition-all before:duration-300 hover:before:w-full",
                      currentSection === 'home' && 'text-blue-600')} 
                       href="#home">Home</a>
                  </li>
                  
                  {/* About Us Dropdown - Hover based */}
                  <li className="group relative"
                      onMouseEnter={() => setActiveDropdown('about')}
                      onMouseLeave={() => setActiveDropdown(null)}>
                    <button
                      className={clsx("nav-link py-2 md:py-1 px-3 inline-block relative hover:text-blue-600 transition-all duration-300 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-blue-600 before:transition-all before:duration-300 hover:before:w-full w-full text-left md:text-inherit",
                        currentSection === 'about' && 'text-blue-600')}
                    >About Us ▾</button>
                    <div className={clsx(
                        "md:absolute md:left-0 md:top-full bg-[#0b1f3a] text-white rounded-xl shadow-2xl min-w-64 p-2 border border-white/10 z-40",
                        // Mobile behavior
                        "md:static w-full",
                        activeDropdown === 'about' ? 'block' : 'hidden md:block md:opacity-0 md:invisible md:group-hover:opacity-100 md:group-hover:visible'
                      )}>
                      <a onClick={handleLinkClick} href="#company-profile" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Company Profile</a>
                      <a onClick={handleLinkClick} href="#vision-mission" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Vision & Mission</a>
                      <a onClick={handleLinkClick} href="#quality-policy" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Quality Policy & Objectives</a>
                      <a onClick={handleLinkClick} href="#team" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Meet Our Team</a>
                      <a onClick={handleLinkClick} href="#certifications" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Certifications</a>
                    </div>
                  </li>

                  {/* Business Areas Dropdown - Hover based */}
                  <li className="group relative"
                      onMouseEnter={() => setActiveDropdown('business')}
                      onMouseLeave={() => setActiveDropdown(null)}>
                    <button
                      className={clsx("nav-link py-2 md:py-1 px-3 inline-block relative hover:text-blue-400 transition-all duration-300 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-blue-400 before:transition-all before:duration-300 hover:before:w-full w-full text-left md:text-inherit",
                        currentSection === 'business' && 'text-blue-400')}
                    >Business Areas ▾</button>
                    <div className={clsx(
                        "md:absolute md:left-0 md:top-full bg-[#0b1f3a] text-white rounded-xl shadow-2xl min-w-72 p-2 z-40 border border-white/10",
                        // Mobile behavior
                        "md:static w-full",
                        activeDropdown === 'business' ? 'block' : 'hidden md:block md:opacity-0 md:invisible md:group-hover:opacity-100 md:group-hover:visible'
                      )}>
                      <div className="relative group/product">
                        <a onClick={handleLinkClick} href="#business" className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">
                          Product Portfolio 
                          <span className="ml-2">▸</span>
                        </a>
                        <div className="md:absolute md:left-full md:top-0 bg-[#0b1f3a] text-white rounded-xl shadow-xl min-w-64 p-2 md:ml-1 border border-white/10 w-full md:w-auto z-50 md:opacity-0 md:invisible md:group-hover/product:opacity-100 md:group-hover/product:visible">
                          <a onClick={handleLinkClick} href="#our-facilities" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Our Facilities</a>
                          <a onClick={handleLinkClick} href="#design%20and%20mfg%20capability" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Design And MFG Capability</a>
                          <a onClick={handleLinkClick} href="#product%20design" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Product Design</a>
                          <a onClick={handleLinkClick} href="#conventional%20measuring%20instrument" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Conventional Measuring Instruments</a>
                          <a onClick={handleLinkClick} href="#foundry%20tool%20%26%20developement" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Foundry Tool & Development</a>
                        </div>
                      </div>
                      <div className="relative group/solutions">
                        <a onClick={handleLinkClick} href="#our-solutions" className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">
                          Our Solutions
                          <span className="ml-2">▸</span>
                        </a>
                        <div className="md:absolute md:left-full md:top-0 bg-[#0b1f3a] text-white rounded-xl shadow-xl min-w-72 p-2 md:ml-1 border border-white/10 w-full md:w-auto z-50 md:opacity-0 md:invisible md:group-hover/solutions:opacity-100 md:group-hover/solutions:visible">
                          <a onClick={handleLinkClick} href="#comprehensive-solution" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Comprehensive Solution</a>
                          <a onClick={handleLinkClick} href="#engineering" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Engineering</a>
                          <a onClick={handleLinkClick} href="#manufacturing" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Manufacturing</a>
                          <a onClick={handleLinkClick} href="#quality-testing" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Quality & Testing</a>
                          <a onClick={handleLinkClick} href="#technical-support" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-300">Technical Support & After-Sales</a>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li>
                    <a onClick={handleLinkClick} className={clsx("nav-link py-2 md:py-1 px-3 inline-block relative hover:text-blue-400 transition-all duration-300 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-blue-400 before:transition-all before:duration-300 hover:before:w-full",
                      currentSection === 'innovation' && 'text-blue-400')} 
                       href="#innovation">Why Precise?</a>
                  </li>
                  <li>
                    <a onClick={handleLinkClick} className={clsx("nav-link py-2 md:py-1 px-3 inline-block relative hover:text-blue-400 transition-all duration-300 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-blue-400 before:transition-all before:duration-300 hover:before:w-full",
                      currentSection === 'clients' && 'text-blue-400')} 
                       href="#clients">Clients</a>
                  </li>
                  <li>
                    <a onClick={handleLinkClick} className={clsx("nav-link py-2 md:py-1 px-3 inline-block relative hover:text-blue-400 transition-all duration-300 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-blue-400 before:transition-all before:duration-300 hover:before:w-full",
                      currentSection === 'contact' && 'text-blue-400')} 
                       href="#contact">Contact Us</a>
                  </li>
                </ul>
              </nav>

              {/* Dark Mode Toggle and Mobile Menu */}
              <div className="flex items-center gap-2">
                <button 
                  aria-label="Toggle dark mode" 
                  onClick={() => setDark(d => !d)} 
                  className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  {dark ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <button 
                  className="md:hidden p-1"
                  onClick={() => setOpen(o => !o)} 
                  aria-label="Menu"
                >
                  <Menu size={18} />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Marquee Bar - REDUCED HEIGHT - Placed behind dropdowns with lower z-index */}
        <div className="bg-blue-50 border-t border-blue-200 relative z-20">
          <div className="max-w-7xl mx-auto overflow-hidden">
            <div
              className="whitespace-nowrap py-1 text-[12px] md:text-sm text-blue-900 font-medium"
              style={{ animation: 'marquee-scroll 18s linear infinite' }}
            >
              <span className="mx-6">
                Design & manufacturer of all types of Foundry Patterns , GDC , LPDC Dies Jigs & fixtures & All types of machining works.
              </span>
              <span className="mx-6">
                Design & manufacturer of all types of Foundry Patterns , GDC , LPDC Dies Jigs & fixtures & All types of machining works.
              </span>
              <span className="mx-6">
                Design & manufacturer of all types of Foundry Patterns , GDC , LPDC Dies Jigs & fixtures & All types of machining works.
              </span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ height: navHeight }} />

      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        
        /* Smooth transitions for dropdowns */
        .group:hover .md\\:group-hover\\:opacity-100 {
          opacity: 1 !important;
        }
        
        .group:hover .md\\:group-hover\\:visible {
          visibility: visible !important;
        }
        
        .group\\/product:hover .md\\:group-hover\\/product\\:opacity-100 {
          opacity: 1 !important;
        }
        
        .group\\/product:hover .md\\:group-hover\\/product\\:visible {
          visibility: visible !important;
        }
        
        .group\\/solutions:hover .md\\:group-hover\\/solutions\\:opacity-100 {
          opacity: 1 !important;
        }
        
        .group\\/solutions:hover .md\\:group-hover\\/solutions\\:visible {
          visibility: visible !important;
        }
      `}</style>
    </>
  )
}