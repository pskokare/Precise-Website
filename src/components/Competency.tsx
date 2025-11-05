import React, { useEffect } from 'react'

const items = [
  { title: '🎯 Challenging Projects', text: 'Successfully delivered complex tooling solutions for diverse industries with precision and excellence' },
  { title: '⚙️ Well Resourced', text: 'State-of-the-art infrastructure with skilled people and advanced technology' },
  { title: '⭐ Top Tier Customers', text: 'Satisfied tooling solutions delivered to leading industries across India and abroad' },
  { title: '💡 Latest Technology', text: 'State-of-art CAD/CAM facilities and pattern shop with "Right first time dimensional okay tool"' },
]

export default function Competency(){
  useEffect(()=>{
    const cards = document.querySelectorAll('.competency-card')
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('revealed') })
    }, { threshold:.1, rootMargin: '0px 0px -100px 0px' })
    cards.forEach(c=>{ c.classList.add('reveal'); io.observe(c) })
    return ()=> io.disconnect()
  },[])

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
      <h2 className="section-title text-white">WHAT MAKES US COMPETENT?</h2>
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {items.map((it, idx)=> (
          <div key={idx} className="competency-card bg-white/95 dark:bg-slate-900/80 backdrop-blur p-8 rounded-2xl cursor-pointer overflow-hidden transition hover:-translate-y-2 hover:scale-[1.01] hover:shadow-2xl relative">
            <div className="absolute inset-0 -left-full bg-gradient-to-r from-transparent via-brand/30 to-transparent transition-all duration-700 hover:left-full"/>
            <h3 className="text-2xl font-bold text-brand mb-2">{it.title}</h3>
            <p className="text-gray-600 dark:text-slate-300 text-lg leading-relaxed">{it.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
