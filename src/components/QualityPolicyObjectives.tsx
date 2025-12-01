// import React from 'react'
// import { ShieldCheck, Clock, Headphones, Lightbulb, User, MessageSquare, Target, Award, Star } from 'lucide-react'

// export default function QualityPolicyObjectives(){
//   return (
//     <div className="py-16 md:py-20 bg-gradient-to-br from-slate-100 via-slate-200/40 to-slate-300/30 dark:from-slate-800 dark:via-slate-700/20 dark:to-slate-900/20">
//       <div className="max-w-6xl mx-auto px-4 md:px-8">
//         {/* Enhanced Breadcrumb */}
//         <div className="flex items-center gap-2 text-sm mb-8">
//           <span className="text-slate-600 dark:text-slate-400">About Us</span>
//           <span className="text-slate-500">▶</span>
//           <span className="font-medium text-slate-800 dark:text-slate-200">Quality Policy & Objectives</span>
//         </div>

//         {/* Main Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
//             Quality Policy & Objectives
//           </h2>
//             <div className="w-24 mx-auto h-1 rounded-full overflow-hidden flex">
//             <div className="w-1/2 h-full bg-black" />
//             <div className="w-1/2 h-full bg-red-600" />
//           </div>
//           <p className="text-slate-600 dark:text-slate-300 mt-6 max-w-2xl mx-auto">
//             Committed to excellence through stringent quality standards and customer-centric approach
//           </p>
//         </div>

//         {/* Quality Policy Section */}
//         <div className="mb-16">
//           {/* <h4 className="text-2xl md:text-3xl font-bold text-slate-400 dark:text-white mb-8 text-center">
//             Our Quality Commitment
//           </h4> */}
          
//           <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl p-8 border border-slate-300 dark:border-slate-600 shadow-md">
//             <p className="text-slate-800 dark:text-slate-300 leading-relaxed text-lg text-justify">
//               Precise Tools operates in industry sectors which are dynamic and demand stringent quality requirements. Over the recent years, while keeping our focus on quality, we have attempted to raise the bar of the quality standards that can be achieved. We believe that quality is our duty and one of the most fundamental.
//             </p>
//           </div>
//         </div>

//         {/* Quality Vision 2020 */}
//         <div className="mb-16">
//           <div className="relative bg-gradient-to-r from-brand/10 to-brand-light/10 dark:from-slate-700/40 dark:to-slate-600/40 rounded-2xl p-8 border border-brand/30 dark:border-slate-600/50 shadow-md">
//             <div className="absolute top-4 right-4">
//               <Target className="text-brand dark:text-brand-light" size={24} />
//             </div>
//             <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">Quality Vision 2020</h3>
//             <p className="text-slate-800 dark:text-slate-300 leading-relaxed text-justify">
//               We aspire to be the most trusted and preferred partner to leading product developers across India and support them with our expertise in foundry tooling and dies. Defence and farm equipment will be a focus sector and we look forward to serving India in these foundational areas. Precise will also navigate around the globe in search of markets which give an opportunity to work on international projects and bring attention to the superior Indian product quality.
//             </p>
//           </div>
//         </div>

//         {/* Customer Centric Objectives */}
//         <div className="mb-8">
//           <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-10 text-center">
//             Customer Centric Objectives
//           </h3>

//           <div className="grid md:grid-cols-3 gap-6">
//             {/* PRECISEDEPEND */}
//             <div className="group relative">
//               <div className="absolute -inset-2 bg-gradient-to-r from-brand to-brand-light rounded-2xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
//               <div className="relative bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl border border-slate-300 dark:border-slate-600 p-6 shadow-md hover:shadow-lg transition-all duration-300 h-full">
//                 <div className="flex items-center gap-3 mb-4">
//                   <div className="w-12 h-12 bg-gradient-to-br from-brand to-brand-light rounded-xl flex items-center justify-center shadow-lg">
//                     <Clock size={24} className="text-white" />
//                   </div>
//                   <h4 className="text-xl font-bold text-slate-900 dark:text-white">PRECISEDEPEND</h4>
//                 </div>
//                 <p className="text-slate-700 dark:text-slate-300 mb-4 font-medium">On time delivery. Reliability. Always.</p>
//                 <ul className="space-y-3">
//                   <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
//                     <ShieldCheck size={18} className="text-brand flex-shrink-0" />
//                     <span>Delivery Commitment</span>
//                   </li>
//                   <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
//                     <Headphones size={18} className="text-brand flex-shrink-0" />
//                     <span>Technical Support</span>
//                   </li>
//                   <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
//                     <Lightbulb size={18} className="text-brand flex-shrink-0" />
//                     <span>Innovative Approach</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             {/* PRECISEONE */}
//             <div className="group relative">
//               <div className="absolute -inset-2 bg-gradient-to-r from-brand to-brand-light rounded-2xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
//               <div className="relative bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl border border-slate-300 dark:border-slate-600 p-6 shadow-md hover:shadow-lg transition-all duration-300 h-full">
//                 <div className="flex items-center gap-3 mb-4">
//                   <div className="w-12 h-12 bg-gradient-to-br from-brand to-brand-light rounded-xl flex items-center justify-center shadow-lg">
//                     <User size={24} className="text-white" />
//                   </div>
//                   <h4 className="text-xl font-bold text-slate-900 dark:text-white">PRECISEONE</h4>
//                 </div>
//                 <p className="text-slate-700 dark:text-slate-300 mb-4 font-medium">One contact person. Directly. Exactly.</p>
//                 <ul className="space-y-3">
//                   <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
//                     <User size={18} className="text-brand flex-shrink-0" />
//                     <span>Single point of contact</span>
//                   </li>
//                   <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
//                     <MessageSquare size={18} className="text-brand flex-shrink-0" />
//                     <span>Clear and short communications</span>
//                   </li>
//                   <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
//                     <ShieldCheck size={18} className="text-brand flex-shrink-0" />
//                     <span>Easy decision making</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             {/* PRECISEAGILE */}
//             <div className="group relative">
//               <div className="absolute -inset-2 bg-gradient-to-r from-brand to-brand-light rounded-2xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
//               <div className="relative bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl border border-slate-300 dark:border-slate-600 p-6 shadow-md hover:shadow-lg transition-all duration-300 h-full">
//                 <div className="flex items-center gap-3 mb-4">
//                   <div className="w-12 h-12 bg-gradient-to-br from-brand to-brand-light rounded-xl flex items-center justify-center shadow-lg">
//                     <Lightbulb size={24} className="text-white" />
//                   </div>
//                   <h4 className="text-xl font-bold text-slate-900 dark:text-white">PRECISEAGILE</h4>
//                 </div>
//                 <p className="text-slate-700 dark:text-slate-300 mb-4 font-medium">Active to requests. Flexible. Swift.</p>
//                 <ul className="space-y-3">
//                   <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
//                     <MessageSquare size={18} className="text-brand flex-shrink-0" />
//                     <span>Quick response to changes</span>
//                   </li>
//                   <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
//                     <Headphones size={18} className="text-brand flex-shrink-0" />
//                     <span>Expert guidance online and offline</span>
//                   </li>
//                   <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
//                     <ShieldCheck size={18} className="text-brand flex-shrink-0" />
//                     <span>Agile to customer needs</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Quote */}
//         <div className="text-center mt-12">
//           <div className="inline-flex items-center gap-4 px-6 py-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border border-slate-300 dark:border-slate-600 shadow-md">
//             <Award className="text-brand" size={20} />
//             <span className="text-sm text-slate-800 dark:text-slate-300 font-medium">
//               Excellence in every detail, commitment in every delivery
//             </span>
//             <Star className="text-brand-light" size={16} />
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }


import React, { useEffect, useRef } from 'react'
import { ShieldCheck, Clock, Headphones, Lightbulb, User, MessageSquare, Target, Award, Star } from 'lucide-react'

export default function QualityPolicyObjectives() {
  const policyRef = useRef<HTMLDivElement>(null)
  const visionRef = useRef<HTMLDivElement>(null)
  const objectivesRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const policyEl = policyRef.current
    const visionEl = visionRef.current
    const objectivesEl = objectivesRef.current

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target === policyEl) {
            entry.target.classList.add('animate-slide-in-left')
          }
          if (entry.target === visionEl) {
            entry.target.classList.add('animate-slide-in-right')
          }
          if (entry.target === objectivesEl) {
            entry.target.classList.add('animate-slide-in-left')
          }
        }
      })
    }, { threshold: 0.3 })

    const cardsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('animate-slide-in-up')
          }, 100)
        }
      })
    }, { threshold: 0.2 })

    if (policyEl) observer.observe(policyEl)
    if (visionEl) observer.observe(visionEl)
    if (objectivesEl) observer.observe(objectivesEl)

    cardsRef.current.forEach(card => {
      if (card) cardsObserver.observe(card)
    })

    return () => {
      if (policyEl) observer.unobserve(policyEl)
      if (visionEl) observer.unobserve(visionEl)
      if (objectivesEl) observer.unobserve(objectivesEl)
      cardsRef.current.forEach(card => {
        if (card) cardsObserver.unobserve(card)
      })
    }
  }, [])

  return (
    <div className="py-16 md:py-20 bg-gradient-to-br from-slate-100 via-slate-200/40 to-slate-300/30 dark:from-slate-800 dark:via-slate-700/20 dark:to-slate-900/20">
      <style>{`
        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInFromUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-in-left {
          animation: slideInFromLeft 0.8s ease-out forwards;
        }
        
        .animate-slide-in-right {
          animation: slideInFromRight 0.8s ease-out forwards;
        }
        
        .animate-slide-in-up {
          animation: slideInFromUp 0.6s ease-out forwards;
        }
        
        .policy-card, .vision-card, .objectives-card, .quality-card {
          opacity: 0;
        }
      `}</style>
      
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Enhanced Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-8">
          <span className="text-slate-600 dark:text-slate-400">About Us</span>
          <span className="text-slate-500">▶</span>
          <span className="font-medium text-slate-800 dark:text-slate-200">Quality Policy & Objectives</span>
        </div>

        {/* Main Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Quality Policy & Objectives
          </h2>
          <div className="w-24 mx-auto h-1 rounded-full overflow-hidden flex">
            <div className="w-1/2 h-full bg-black" />
            <div className="w-1/2 h-full bg-red-600" />
          </div>
          <p className="text-slate-600 dark:text-slate-300 mt-6 max-w-2xl mx-auto">
            Committed to excellence through stringent quality standards and customer-centric approach
          </p>
        </div>

        {/* Quality Policy Section - Slides from Left */}
        <div ref={policyRef} className="policy-card mb-16">
          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl p-8 border border-slate-300 dark:border-slate-600 shadow-md">
            <p className="text-slate-800 dark:text-slate-300 leading-relaxed text-lg text-justify">
              Precise Tools operates in industry sectors which are dynamic and demand stringent quality requirements. Over the recent years, while keeping our focus on quality, we have attempted to raise the bar of the quality standards that can be achieved. We believe that quality is our duty and one of the most fundamental.
            </p>
          </div>
        </div>

        {/* Quality Vision 2020 - Slides from Right */}
        <div ref={visionRef} className="vision-card mb-16">
          <div className="relative bg-gradient-to-r from-brand/10 to-brand-light/10 dark:from-slate-700/40 dark:to-slate-600/40 rounded-2xl p-8 border border-brand/30 dark:border-slate-600/50 shadow-md">
            <div className="absolute top-4 right-4">
              <Target className="text-brand dark:text-brand-light" size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">Quality Vision 2020</h3>
            <p className="text-slate-800 dark:text-slate-300 leading-relaxed text-justify">
              We aspire to be the most trusted and preferred partner to leading product developers across India and support them with our expertise in foundry tooling and dies. Defence and farm equipment will be a focus sector and we look forward to serving India in these foundational areas. Precise will also navigate around the globe in search of markets which give an opportunity to work on international projects and bring attention to the superior Indian product quality.
            </p>
          </div>
        </div>

        {/* Customer Centric Objectives - Slides from Left */}
        <div ref={objectivesRef} className="objectives-card mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-10 text-center">
            Customer Centric Objectives
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {/* PRECISEDEPEND - Slides from Up */}
            <div ref={el => cardsRef.current[0] = el} className="quality-card group relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-brand to-brand-light rounded-2xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
              <div className="relative bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl border border-slate-300 dark:border-slate-600 p-6 shadow-md hover:shadow-lg transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand to-brand-light rounded-xl flex items-center justify-center shadow-lg">
                    <Clock size={24} className="text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">PRECISEDEPEND</h4>
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-4 font-medium">On time delivery. Reliability. Always.</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <ShieldCheck size={18} className="text-brand flex-shrink-0" />
                    <span>Delivery Commitment</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <Headphones size={18} className="text-brand flex-shrink-0" />
                    <span>Technical Support</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <Lightbulb size={18} className="text-brand flex-shrink-0" />
                    <span>Innovative Approach</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* PRECISEONE - Slides from Up */}
            <div ref={el => cardsRef.current[1] = el} className="quality-card group relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-brand to-brand-light rounded-2xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
              <div className="relative bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl border border-slate-300 dark:border-slate-600 p-6 shadow-md hover:shadow-lg transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand to-brand-light rounded-xl flex items-center justify-center shadow-lg">
                    <User size={24} className="text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">PRECISEONE</h4>
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-4 font-medium">One contact person. Directly. Exactly.</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <User size={18} className="text-brand flex-shrink-0" />
                    <span>Single point of contact</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <MessageSquare size={18} className="text-brand flex-shrink-0" />
                    <span>Clear and short communications</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <ShieldCheck size={18} className="text-brand flex-shrink-0" />
                    <span>Easy decision making</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* PRECISEAGILE - Slides from Up */}
            <div ref={el => cardsRef.current[2] = el} className="quality-card group relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-brand to-brand-light rounded-2xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
              <div className="relative bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl border border-slate-300 dark:border-slate-600 p-6 shadow-md hover:shadow-lg transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand to-brand-light rounded-xl flex items-center justify-center shadow-lg">
                    <Lightbulb size={24} className="text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">PRECISEAGILE</h4>
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-4 font-medium">Active to requests. Flexible. Swift.</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <MessageSquare size={18} className="text-brand flex-shrink-0" />
                    <span>Quick response to changes</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <Headphones size={18} className="text-brand flex-shrink-0" />
                    <span>Expert guidance online and offline</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <ShieldCheck size={18} className="text-brand flex-shrink-0" />
                    <span>Agile to customer needs</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border border-slate-300 dark:border-slate-600 shadow-md">
            <Award className="text-brand" size={20} />
            <span className="text-sm text-slate-800 dark:text-slate-300 font-medium">
              Excellence in every detail, commitment in every delivery
            </span>
            <Star className="text-brand-light" size={16} />
          </div>
        </div>
      </div>
    </div>
  )
}