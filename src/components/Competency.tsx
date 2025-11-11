import React, { useEffect } from 'react'
import { Target, Wrench, Award, Cpu } from 'lucide-react'

const items = [
  { Icon: Target, title: 'Challenging Projects', text: 'Successfully delivered complex tooling solutions for diverse industries with precision and excellence' },
  { Icon: Wrench, title: 'Well Resourced', text: 'State-of-the-art infrastructure with skilled people and advanced technology' },
  { Icon: Award, title: 'Top Tier Customers', text: 'Satisfied tooling solutions delivered to leading industries across India and abroad' },
  { Icon: Cpu, title: 'Latest Technology', text: 'State-of-art CAD/CAM facilities and pattern shop with "Right first time dimensional okay tool"' },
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
      <h3 className="text-2xl md:text-3xl font-bold text-black dark:text-black mb-4">What Makes us Competent?</h3>
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {items.map((it, idx)=> {
          const Icon = it.Icon
          return (
            <div key={idx} className="competency-card border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 rounded-2xl cursor-pointer overflow-hidden transition hover:-translate-y-2 hover:scale-[1.01] hover:shadow-2xl relative">
              <div className="flex items-center gap-3 mb-2">
                <Icon className="w-6 h-6 text-slate-700" />
                <h3 className="text-xl md:text-2xl font-bold text-black dark:text-black">{it.title}</h3>
              </div>
              <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">{it.text}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
