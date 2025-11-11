import React, { useEffect } from 'react'
import { BarChart3, BadgeCheck, Target, Users, Clock, Wrench } from 'lucide-react'

const items = [
  { Icon: BarChart3, title: '2 Decade of Experience', text: 'Proven track record in delivering quality tooling solutions to various industries' },
  { Icon: BadgeCheck, title: 'ISO 9001:2015 Certified', text: 'Quality management system certified for excellence' },
  { Icon: Target, title: 'Quality Assurance', text: 'Rigorous quality control and testing procedures for perfect results' },
  { Icon: Users, title: 'Customer Satisfaction', text: 'Dedicated to meeting and exceeding client expectations every time' },
  { Icon: Clock, title: 'On Time Delivery', text: 'Committed to project timelines and meeting deadlines consistently' },
  { Icon: Wrench, title: 'Skillful Team', text: 'Experienced engineers and technical professionals ready for challenges' },
]

export default function Features(){
  useEffect(()=>{
    const cards = document.querySelectorAll('.feature-card')
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('revealed') })
    }, { threshold:.1, rootMargin: '0px 0px -100px 0px' })
    cards.forEach((c,i)=>{ (c as HTMLElement).style.transitionDelay = `${i*0.1}s`; c.classList.add('reveal'); io.observe(c) })
    return ()=> io.disconnect()
  },[])

  return (
    <div>
      <h4 className="text-2xl md:text-3xl font-bold text-black dark:text-black mb-2">Why Choose Us</h4>
      <div className="grid md:grid-cols-3 gap-8 mt-10">
        {items.map((it, idx)=> {
          const Icon = it.Icon
          const bgClasses = ['bg-slate-50','bg-gray-50','bg-stone-50','bg-zinc-50','bg-neutral-50','bg-white']
          return (
            <div key={idx} className={`feature-card text-center p-10 rounded-2xl border border-slate-300 dark:border-slate-700 ${bgClasses[idx % bgClasses.length]} dark:bg-slate-900 hover:shadow-2xl transition hover:-translate-y-2 hover:rotate-1`}>
              <div className="w-24 h-24 grid place-items-center rounded-full border border-slate-300 dark:border-slate-600 text-slate-700 mx-auto mb-6">
                <Icon className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-black dark:text-black mb-2">{it.title}</h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{it.text}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
