import React, { useEffect } from 'react'

export default function Particles(){
  useEffect(()=>{
    const count = 30
    const els: HTMLDivElement[] = []
    for(let i=0;i<count;i++){
      const p = document.createElement('div')
      p.className = 'particle'
      p.style.left = Math.random()*100 + '%'
      p.style.top = Math.random()*100 + '%'
      p.style.transition = 'transform 3s'
      document.body.appendChild(p)
      els.push(p)
    }
    const id = setInterval(()=>{
      els.forEach(el=>{
        el.style.transform = `translate(${Math.random()*100-50}px, ${Math.random()*100-50}px)`
      })
    }, 3000)
    return ()=>{ clearInterval(id); els.forEach(el=> el.remove()) }
  },[])
  return null
}
