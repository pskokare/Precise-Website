import React, { useEffect, useMemo, useState } from 'react'

const slides = [
  {
    title: 'A proud team of experienced engineers with an innovative approach.',
    text: 'Precise Tools has a qualified team of engineers and professionals ready to take on new industry challenges.',
    cta: { label: 'KNOW MORE', href: '#about' },
    local: '/images/hero1.jpg',
    fallback: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&q=80',
  },
  {
    title: 'Your partner in manufacturing of foundry tooling, dies and fixtures.',
    text: 'Precise Tools has consistently embraced innovation to provide reliable services to a wide range of industries.',
    cta: { label: 'KNOW MORE', href: '#business' },
    local: '/images/hero2.jpg',
    fallback: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=1000&q=80',
  },
  {
    title: 'Precise, reliable and agile tooling solutions.',
    text: 'For over the past decades, Precise Tools has been able to provide reliable tooling solutions with state-of-art technology.',
    cta: { label: 'KNOW MORE', href: '#our-solutions' },
    local: '/images/hero3.jpg',
    fallback: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1000&q=80',
  },
]

export default function HeroSlider() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative overflow-hidden" style={{height: 700}}>
      {slides.map((s, i) => (
        <div key={i} className={`absolute inset-0 ${i===index? 'flex':'hidden'} `} style={{ backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-brand/80 to-brand-light/60" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 h-full flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-white md:max-w-xl pt-16">
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-lg mb-4">{s.title}</h2>
              <p className="text-lg md:text-xl drop-shadow mb-6">{s.text}</p>
              <a href={s.cta.href} className="inline-block px-8 py-3 rounded-full font-bold text-brand bg-white shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:-translate-y-1 transition">{s.cta.label}</a>
            </div>
            <div className="pt-12">
              <img
                src={s.local}
                onError={(e)=>{ e.currentTarget.src = s.fallback }}
                alt="slide"
                className="max-w-[550px] max-h-[500px] object-contain drop-shadow-2xl animate-float"
              />
            </div>
          </div>
        </div>
      ))}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, i) => (
          <button key={i} onClick={()=>setIndex(i)} className={`h-3.5 rounded-full border-2 border-white transition ${i===index? 'bg-white w-10 shadow-[0_0_20px_rgba(255,255,255,0.8)]':'bg-white/50 w-3.5 hover:bg-white/80 hover:scale-110'}`} aria-label={`Slide ${i+1}`}></button>
        ))}
      </div>
    </div>
  )
}
