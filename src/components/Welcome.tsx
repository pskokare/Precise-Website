// import React, { useEffect, useRef } from 'react'
// import { Target, Award, Users, Clock, CheckCircle, DollarSign, TrendingUp, Zap, Calendar, Users as Team, Cpu, Calendar as Experience, Globe, Wrench, Settings, Shield, PhoneCall } from 'lucide-react'

// export default function Welcome() {
//   const ref = useRef<HTMLDivElement>(null)
//   useEffect(() => {
//     const el = ref.current!
//     el.classList.add('reveal')
//     const io = new IntersectionObserver((entries) => {
//       entries.forEach(e => { if (e.isIntersecting) el.classList.add('revealed') })
//     }, { threshold: .1, rootMargin: '0px 0px -100px 0px' })
//     io.observe(el)
//     return () => io.disconnect()
//   }, [])

//   const expertisePoints = [
//     {
//       icon: Team,
//       title: "We are having design experienced team in Satara."
//     },
//     {
//       icon: Cpu,
//       title: "We are having Autocast-Simulation support facility inhouse."
//     },
//     {
//       icon: Experience,
//       title: "More than 15years experience team in shell mold."
//     },
//     {
//       icon: Globe,
//       title: "We have done export of 10 to 15 projects at UAE."
//     },
//     {
//       icon: Settings,
//       title: "We provide total ready for trial setup assembly."
//     },
//     {
//       icon: Wrench,
//       title: "Our tools are easy to mount and dismantle within a hour (SMED) Design."
//     },
//     {
//       icon: TrendingUp,
//       title: "We are having 4vmc + 2more booked, expected to receive in Aug25 at our facility."
//     },
//     {
//       icon: Users,
//       title: "We are having efficient team of operator & workers to complete the projects in optimum durations."
//     },
//     {
//       icon: Shield,
//       title: "We take full responsibility of our tool till it gets ok."
//     },
//     {
//       icon: PhoneCall,
//       title: "We do visit your facilities to address the functioning of our supplied work & help your team to streamline your supplies."
//     }
//   ]

//   return (
//      <div ref={ref} className="min-h-screen py-15 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800"> {/* Increased top padding */}
//       <div className="w-full px-4 md:px-8"> {/* Removed max-width constraint */}
//         {/* Invisible anchors for About dropdown */}
//         <div id="company-profile" className="scroll-mt-24" />

//         {/* Enhanced Header - Moved down */}
//         <div className="text-center mb-16 pt-8"> {/* Added top padding */}
//           <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-6"> {/* Increased text size */}
//             <span className="text-red-600">Welcome to </span> {/* Changed to red-600 */}
//             <span className="text-black">Precise Tools</span>
//           </h2>
//           <div className="w-32 mx-auto mb-8 h-1.5 rounded-full overflow-hidden flex"> {/* Increased size */}
//             <div className="w-1/2 h-full bg-black" />
//             <div className="w-1/2 h-full bg-red-600" />
//           </div>
//           <p className="text-xl text-slate-700 dark:text-slate-300 max-w-2xl mx-auto"> {/* Increased text size */}
//             Design, manufacturing and supplying high quality tooling through CAD/CAM technology
//           </p>
//         </div>

//         {/* Stats row */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
//           <div className="glass-effect rounded-2xl p-5 border border-white/30 text-center shadow-soft">
//             <div className="text-2xl font-extrabold text-slate-900">2012</div>
//             <div className="text-xs uppercase tracking-wide text-slate-500 mt-1">Established</div>
//           </div>
//           <div className="glass-effect rounded-2xl p-5 border border-white/30 text-center shadow-soft">
//             <div className="text-2xl font-extrabold text-slate-900">15+ </div>
//             <div className="text-xs uppercase tracking-wide text-slate-500 mt-1">Years Experience</div>
//           </div>
//           <div className="glass-effect rounded-2xl p-5 border border-white/30 text-center shadow-soft">
//             <div className="text-2xl font-extrabold text-slate-900">Satara</div>
//             <div className="text-xs uppercase tracking-wide text-slate-500 mt-1">Design Team</div>
//           </div>
//           <div className="glass-effect rounded-2xl p-5 border border-white/30 text-center shadow-soft">
//             <div className="text-2xl font-extrabold text-slate-900">Project Experts</div>
//             <div className="text-xs uppercase tracking-wide text-slate-500 mt-1">Export Projects</div>
//           </div>
//         </div>

//         <div className="grid md:grid-cols-1 gap-16 items-center">
//           {/* Text Content with Glass Effect - Full width */}
//           <div className="relative max-w-6xl mx-auto w-full">
//             {/* Glass Background */}
//             <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-3xl border border-white/20 shadow-2xl -z-10" />

//             {/* Content Container */}
//             <div className="relative p-8">
//               {/* Enhanced Main Heading with Cross Underline */}
//               <div className="flex items-start gap-4 mb-8 group cursor-pointer">
//                 <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-brand to-brand-light rounded-2xl flex items-center justify-center shadow-lg">
//                   <Target className="text-white" size={24} />
//                 </div>
//                 <div className="relative">
//                   <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">
//                     <span className="text-xl md:text-2xl font-bold text-black dark:text-black">Precise Tools expertise in foundry tooling.</span>
//                   </h3>
//                   {/* Cross Underlines for Subheading */}
//                   <div className="relative mt-3">
//                     <div className="absolute left-0 w-0 h-0.5 bg-gradient-to-r from-brand to-brand-light group-hover:w-full transition-all duration-500 delay-100 origin-left" />
//                     <div className="absolute left-0 w-0 h-0.5 bg-gradient-to-r from-brand-light to-brand group-hover:w-full transition-all duration-500 delay-200 origin-right mt-1.5" />
//                   </div>
//                 </div>
//               </div>

//               {/* Enhanced Text Content */}
//               <div className="space-y-6 mb-8">
//                 <p className="text-gray-700 dark:text-slate-300 text-lg leading-relaxed text-justify bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-200 dark:border-slate-600 hover:border-brand/30 dark:hover:border-brand-light/40 transition-all duration-300 font-sans font-medium tracking-wide">
//                   Precise Tools is engaged in design, manufacturing and supplying a vast gamut of high quality tooling through CAD/CAM technology. Our manufacturing facility is fully equipped, capable of making most intricate and complex tooling suitable for Foundry Patterns, GDC/PDC dies, Press Tools, Plastic Moulds & Jigs-Fixtures equipment application.
//                 </p>

//                 <p className="text-gray-700 dark:text-slate-300 text-lg leading-relaxed text-justify bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-200 dark:border-slate-600 hover:border-brand/30 dark:hover:border-brand-light/40 transition-all duration-300 font-sans font-medium">
//                   <strong className="font-semibold text-gray-900 dark:text-white">Year of establishment:</strong> 2012
//                 </p>
//               </div>

//               {/* Expertise Points Grid */}
//               <div className="mb-8">
//                 <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
//                   <CheckCircle className="text-brand" size={24} />
//                   Our Expertise Highlights:
//                 </h4>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   {expertisePoints.map((point, index) => (
//                     <div key={index} className="flex items-start gap-4 p-4 bg-white/60 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-600 hover:border-brand/40 transition-all duration-300 group hover:shadow-lg">
//                       <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-brand to-brand-light rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
//                         <point.icon className="text-white" size={20} />
//                       </div>
//                       <div className="flex-1">
//                         <p className="text-sm text-gray-700 dark:text-slate-300 font-medium leading-relaxed">
//                           {point.title}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Additional Info */}
//               <div className="space-y-4 text-gray-700 dark:text-slate-300">
//                 <p className="text-justify">
//                   <strong>Client satisfaction</strong> is our prime concern and so we strive to provide them with only unparalleled and exclusive quality tooling & services. We make sure to provide the solutions exactly as per their requirements with genuine and nominal pricing.
//                 </p>
//                 <p className="text-justify font-medium text-brand dark:text-brand-light">
//                   We have great pleasure to invite you to see our infrastructure at any time, date and day convenient to you.
//                 </p>
//               </div>

//               {/* Enhanced CTA Button */}
//               <a
//                 href="#business"
//                 className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-slate-800 border-[3px] border-gray-700 bg-transparent transform hover:-translate-y-1 transition-all duration-300 mt-8"
//               >
//                 <span className="relative z-10">VIEW OUR PROFILE</span>
//                 <div className="relative z-10 transform group-hover:translate-x-2 transition-transform duration-300">
//                   →
//                 </div>
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }



import React, { useEffect, useRef } from 'react'
import { Target, Award, Users, Clock, CheckCircle, DollarSign, TrendingUp, Zap, Calendar, Users as Team, Cpu, Calendar as Experience, Globe, Wrench, Settings, Shield, PhoneCall } from 'lucide-react'

export default function Welcome() {
  const ref = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const expertiseRef = useRef<HTMLDivElement>(null)
  const expertisePointsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const el = ref.current!
    el.classList.add('reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) el.classList.add('revealed') })
    }, { threshold: .1, rootMargin: '0px 0px -100px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    // Stats cards animation
    const statsEl = statsRef.current!
    const statsIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.stat-card')
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('animate-in')
            }, index * 200)
          })
        }
      })
    }, { threshold: 0.3 })
    statsIO.observe(statsEl)

    // Expertise section animation
    const expertiseEl = expertiseRef.current!
    const expertiseIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
        }
      })
    }, { threshold: 0.3 })
    expertiseIO.observe(expertiseEl)

    // Expertise points animation
    const pointsIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('animate-in')
          }, 100)
        }
      })
    }, { threshold: 0.2 })

    expertisePointsRef.current.forEach(point => {
      if (point) pointsIO.observe(point)
    })

    return () => {
      statsIO.disconnect()
      expertiseIO.disconnect()
      pointsIO.disconnect()
    }
  }, [])

  const expertisePoints = [
    {
      icon: Team,
      title: "We are having design experienced team in Satara."
    },
    {
      icon: Cpu,
      title: "We are having Autocast-Simulation support facility inhouse."
    },
    {
      icon: Experience,
      title: "More than 15years experience team in shell mold."
    },
    {
      icon: Globe,
      title: "We have done export of 10 to 15 projects at UAE."
    },
    {
      icon: Settings,
      title: "We provide total ready for trial setup assembly."
    },
    {
      icon: Wrench,
      title: "Our tools are easy to mount and dismantle within a hour (SMED) Design."
    },
    {
      icon: TrendingUp,
      title: "We are having 4vmc + 2more booked, expected to receive in Aug25 at our facility."
    },
    {
      icon: Users,
      title: "We are having efficient team of operator & workers to complete the projects in optimum durations."
    },
    {
      icon: Shield,
      title: "We take full responsibility of our tool till it gets ok."
    },
    {
      icon: PhoneCall,
      title: "We do visit your facilities to address the functioning of our supplied work & help your team to streamline your supplies."
    }
  ]

  return (
    <div ref={ref} className="min-h-screen py-15 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <style >
        {`
        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .stat-card {
          opacity: 0;
          transform: translateX(-50px);
          transition: all 0.6s ease-out;
        }
        
        .stat-card:nth-child(3),
        .stat-card:nth-child(4) {
          transform: translateX(50px);
        }
        
        .stat-card.animate-in {
          opacity: 1;
          transform: translateX(0);
        }
        
        .expertise-heading {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease-out;
        }
        
        .expertise-heading.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        
        .expertise-point {
          opacity: 0;
          transform: translateX(-30px);
          transition: all 0.6s ease-out;
        }
        
        .expertise-point:nth-child(even) {
          transform: translateX(30px);
        }
        
        .expertise-point.animate-in {
          opacity: 1;
          transform: translateX(0);
        }
      `}
      </style>
      
      <div className="w-full px-4 md:px-8">
        {/* Invisible anchors for About dropdown */}
        <div id="company-profile" className="scroll-mt-24" />

        {/* Enhanced Header - Moved down */}
        <div className="text-center mb-16 pt-8">
          <h2 className="text-4xl md:text-4xl font-extrabold text-black mb-6">
            <span className="text-red-600">Welcome to </span>
            <span className="text-black">Precise Tools</span>
          </h2>
          <div className="w-32 mx-auto mb-8 h-1.5 rounded-full overflow-hidden flex">
            <div className="w-1/2 h-full bg-black" />
            <div className="w-1/2 h-full bg-red-600" />
          </div>
          <p className="text-xl text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
            Design, manufacturing and supplying high quality tooling through CAD/CAM technology
          </p>
        </div>

        {/* Stats row with animation */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="stat-card glass-effect rounded-2xl p-5 border border-white/30 text-center shadow-soft">
            <div className="text-2xl font-extrabold text-slate-900">2012</div>
            <div className="text-xs uppercase tracking-wide text-slate-500 mt-1">Established</div>
          </div>
          <div className="stat-card glass-effect rounded-2xl p-5 border border-white/30 text-center shadow-soft">
            <div className="text-2xl font-extrabold text-slate-900">15+ </div>
            <div className="text-xs uppercase tracking-wide text-slate-500 mt-1">Years Experience</div>
          </div>
          <div className="stat-card glass-effect rounded-2xl p-5 border border-white/30 text-center shadow-soft">
            <div className="text-2xl font-extrabold text-slate-900">Satara</div>
            <div className="text-xs uppercase tracking-wide text-slate-500 mt-1">Design Team</div>
          </div>
          <div className="stat-card glass-effect rounded-2xl p-5 border border-white/30 text-center shadow-soft">
            <div className="text-2xl font-extrabold text-slate-900">Project Experts</div>
            <div className="text-xs uppercase tracking-wide text-slate-500 mt-1">Export Projects</div>
          </div>
        </div>

        <div className="grid md:grid-cols-1 gap-16 items-center">
          {/* Text Content with Glass Effect - Full width */}
          <div className="relative max-w-6xl mx-auto w-full">
            {/* Glass Background */}
            <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-3xl border border-white/20 shadow-2xl -z-10" />

            {/* Content Container */}
            <div className="relative p-8">
              {/* Enhanced Main Heading with Cross Underline */}
              <div className="flex items-start gap-4 mb-8 group cursor-pointer">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-brand to-brand-light rounded-2xl flex items-center justify-center shadow-lg">
                  <Target className="text-white" size={24} />
                </div>
                <div className="relative">
                  <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">
                    <span className="text-xl md:text-2xl font-bold text-black dark:text-black">Precise Tools expertise in foundry tooling.</span>
                  </h3>
                  {/* Cross Underlines for Subheading */}
                  <div className="relative mt-3">
                    <div className="absolute left-0 w-0 h-0.5 bg-gradient-to-r from-brand to-brand-light group-hover:w-full transition-all duration-500 delay-100 origin-left" />
                    <div className="absolute left-0 w-0 h-0.5 bg-gradient-to-r from-brand-light to-brand group-hover:w-full transition-all duration-500 delay-200 origin-right mt-1.5" />
                  </div>
                </div>
              </div>

              {/* Enhanced Text Content */}
              <div className="space-y-6 mb-8">
                <p className="text-gray-700 dark:text-slate-300 text-lg leading-relaxed text-justify bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-200 dark:border-slate-600 hover:border-brand/30 dark:hover:border-brand-light/40 transition-all duration-300 font-sans font-medium tracking-wide">
                  Precise Tools is engaged in design, manufacturing and supplying a vast gamut of high quality tooling through CAD/CAM technology. Our manufacturing facility is fully equipped, capable of making most intricate and complex tooling suitable for Foundry Patterns, GDC/PDC dies, Press Tools, Plastic Moulds & Jigs-Fixtures equipment application.
                </p>

                <p className="text-gray-700 dark:text-slate-300 text-lg leading-relaxed text-justify bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-200 dark:border-slate-600 hover:border-brand/30 dark:hover:border-brand-light/40 transition-all duration-300 font-sans font-medium">
                  <strong className="font-semibold text-gray-900 dark:text-white">Year of establishment:</strong> 2012
                </p>
              </div>

              {/* Expertise Points Grid with Animation */}
              <div className="mb-8">
                <div ref={expertiseRef} className="expertise-heading">
                  <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                    <CheckCircle className="text-brand" size={24} />
                    Our Expertise Highlights:
                  </h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {expertisePoints.map((point, index) => (
                    <div 
                      key={index}
                      ref={el => expertisePointsRef.current[index] = el}
                      className="expertise-point flex items-start gap-4 p-4 bg-white/60 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-600 hover:border-brand/40 transition-all duration-300 group hover:shadow-lg"
                    >
                      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-brand to-brand-light rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <point.icon className="text-white" size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-700 dark:text-slate-300 font-medium leading-relaxed">
                          {point.title}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-4 text-gray-700 dark:text-slate-300">
                <p className="text-justify">
                  <strong>Client satisfaction</strong> is our prime concern and so we strive to provide them with only unparalleled and exclusive quality tooling & services. We make sure to provide the solutions exactly as per their requirements with genuine and nominal pricing.
                </p>
                <p className="text-justify font-medium text-brand dark:text-brand-light">
                  We have great pleasure to invite you to see our infrastructure at any time, date and day convenient to you.
                </p>
              </div>

              {/* Enhanced CTA Button */}
              <a
                href="#business"
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-slate-800 border-[3px] border-gray-700 bg-transparent transform hover:-translate-y-1 transition-all duration-300 mt-8"
              >
                <span className="relative z-10">VIEW OUR PROFILE</span>
                <div className="relative z-10 transform group-hover:translate-x-2 transition-transform duration-300">
                  →
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}