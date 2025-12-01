import React, { useEffect, useState } from 'react'

export default function ScrollTop(){
  const [visible, setVisible] = useState(false)
  useEffect(()=>{
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return ()=> window.removeEventListener('scroll', onScroll)
  },[])

  return (
    <button aria-label="Scroll to top" onClick={()=>window.scrollTo({top:0, behavior:'smooth'})} className={`fixed bottom-8 right-3 w-12 h-12 rounded-full grid place-items-center text-white bg-gradient-to-br from-brand to-brand-light shadow-xl transition ${visible? 'opacity-100 translate-y-0': 'opacity-0 translate-y-6 pointer-events-none'}`}>↑</button>
  )
}
