import React, { useEffect, useRef } from 'react'

export default function Welcome() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const el = ref.current!
    el.classList.add('reveal')
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting) el.classList.add('revealed') })
    }, { threshold: .1, rootMargin: '0px 0px -100px 0px' })
    io.observe(el)
    return ()=> io.disconnect()
  },[])

  return (
    <div ref={ref}>
      {/* Invisible anchors for About dropdown */}
      <div id="company-profile" className="scroll-mt-24" />
      <h2 className="section-title">WELCOME TO PRECISE TOOLS</h2>
      <div className="grid md:grid-cols-2 gap-12 mt-10 items-center">
        <div>
          <h3 className="text-2xl md:text-3xl text-brand-light mb-6 pl-5 relative"><span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-full bg-gradient-to-b from-brand-light to-brand"/>Precise, reliable and agile tooling solutions.</h3>
          <p className="text-gray-600 dark:text-slate-300 mb-4 text-justify">For over the past 2 decades, Precise Tools has been able to provide the reliable tooling solutions. We have supplied equipment to prominent industries in varied streams of the industry in India and abroad.</p>
          <p className="text-gray-600 dark:text-slate-300 mb-4 text-justify">Precise Tools is recognized for its technical expertise in the critical tool and core making and has proven its calibre time and again.</p>
          <p className="text-gray-600 dark:text-slate-300 mb-8 text-justify">Having the state of art in-house CAD / CAM facilities and pattern shop, we are able to provide our esteemed customers foundries and engineering companies with the highest quality foundry patterns required for excellent metal casting.</p>
          <a href="#business" className="inline-block px-8 py-3 rounded-full font-bold text-brand bg-white border border-slate-200 shadow hover:-translate-y-1 transition">PROFILE</a>
        </div>
        <div className="relative">
          <div className="absolute -top-5 -right-5 w-full h-full rounded-xl bg-gradient-to-br from-brand-light to-brand opacity-10 -z-10"/>
          <img className="rounded-xl shadow-2xl transition hover:rotate-2 hover:scale-[1.03]" src="/images/hero3.jpg" alt="Factory Workshop"/>
        </div>
      </div>
    </div>
  )
}
