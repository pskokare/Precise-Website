import React, { useEffect } from 'react'

const items = [
  { icon: '📊', title: '2 Decade of Experience', text: 'Proven track record in delivering quality tooling solutions to various industries' },
  { icon: '✓', title: 'ISO 9001:2015 Certified', text: 'Quality management system certified for excellence' },
  { icon: '🎯', title: 'Quality Assurance', text: 'Rigorous quality control and testing procedures for perfect results' },
  { icon: '😊', title: 'Customer Satisfaction', text: 'Dedicated to meeting and exceeding client expectations every time' },
  { icon: '⚡', title: 'On Time Delivery', text: 'Committed to project timelines and meeting deadlines consistently' },
  { icon: '👥', title: 'Skillful Team', text: 'Experienced engineers and technical professionals ready for challenges' },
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
      <h4 className="section-title-sm">Why Choose Us</h4>
      <div className="grid md:grid-cols-3 gap-8 mt-10">
        {items.map((it, idx)=> (
          <div key={idx} className="feature-card text-center p-10 rounded-2xl bg-white dark:bg-slate-900 shadow-soft hover:shadow-2xl transition hover:-translate-y-2 hover:rotate-1">
            <div className="w-24 h-24 grid place-items-center rounded-full bg-gradient-to-br from-brand to-brand-light text-white text-3xl mx-auto mb-6 shadow-xl transition will-change-transform">{it.icon}</div>
            <h3 className="text-xl font-bold text-brand mb-2">{it.title}</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{it.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
