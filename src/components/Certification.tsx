import React from 'react'
import { Award, CheckCircle2, Shield, Clock, Users, Star, BadgeCheck, FileDown } from 'lucide-react'

const highlights = [
  { icon: Star, title: '2 Decade of Experience' },
  { icon: BadgeCheck, title: 'ISO 9001:2015 Certified' },
  { icon: Shield, title: 'Quality Assurance' },
  { icon: Users, title: 'Customer Satisfaction' },
  { icon: Clock, title: 'On Time Delivery' },
  { icon: Award, title: 'Skillful Team' },
]

export default function Certification(){
  return (
    <div className="bg-white dark:bg-slate-900">
      <div className="relative h-48 md:h-56 overflow-hidden rounded-b-2xl border-b border-slate-200 dark:border-slate-700">
        <img
          src="/images/certificationpage.jpg"
          alt="Certification"
          className="absolute inset-0 w-full h-full object-cover scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40 grid place-items-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">CERTIFICATION</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="text-sm text-slate-500 dark:text-slate-400">About Us &gt; Certification</div>
          <a href="#" className="text-sky-600 hover:underline inline-flex items-center gap-2 text-sm">
            <FileDown size={16}/> Download ISO certificate
          </a>
        </div>

        {/* <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-6">CERTIFICATION</h2> */}

        {/* Certificate Section - Updated for 4 certificates */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border-2 border-green-500/80 shadow-sm p-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* ISO Certificate */}
            <div className="flex flex-col items-center">
              <div className="text-green-700 dark:text-green-400 font-semibold text-lg mb-4">ISO 9001:2015</div>
              <div className="group w-full rounded-lg overflow-hidden bg-white dark:bg-slate-700 grid place-items-center p-2">
                <img
                  src="/images/certificate1.png"
                  alt="ISO 9001:2015 Certificate"
                  className="w-full h-auto max-h-[300px] object-contain transition-transform duration-300 ease-out group-hover:scale-110 cursor-zoom-in"
                  loading="lazy"
                />
              </div>
            </div>
            
            {/* GST Certificate */}
            <div className="flex flex-col items-center">
              <div className="text-green-700 dark:text-green-400 font-semibold text-lg mb-4">GST</div>
              <div className="group w-full rounded-lg overflow-hidden bg-white dark:bg-slate-700 grid place-items-center p-2">
                <img
                  src="/images/certificate2.jpg"
                  alt="GST Certificate"
                  className="w-full h-auto max-h-[300px] object-contain transition-transform duration-300 ease-out group-hover:scale-110 cursor-zoom-in"
                  loading="lazy"
                />
              </div>
            </div>

            {/* IEC Certificate */}
            <div className="flex flex-col items-center">
              <div className="text-green-700 dark:text-green-400 font-semibold text-lg mb-4">IEC Certificate</div>
              <div className="group w-full rounded-lg overflow-hidden bg-white dark:bg-slate-700 grid place-items-center p-2">
                <img
                  src="/images/certificate3.png"
                  alt="IEC Certificate"
                  className="w-full h-auto max-h-[300px] object-contain transition-transform duration-300 ease-out group-hover:scale-110 cursor-zoom-in"
                  loading="lazy"
                />
              </div>
            </div>

            {/* MPCB Certificate */}
            <div className="flex flex-col items-center">
              <div className="text-green-700 dark:text-green-400 font-semibold text-lg mb-4">MPCB Certificate</div>
              <div className="group w-full rounded-lg overflow-hidden bg-white dark:bg-slate-700 grid place-items-center p-2">
                <img
                  src="/images/certificate4.png"
                  alt="MPCB Certificate"
                  className="w-full h-auto max-h-[300px] object-contain transition-transform duration-300 ease-out group-hover:scale-110 cursor-zoom-in"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {highlights.map(({icon: Icon, title}) => (
            <div key={title} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 grid place-items-center">
                <Icon size={20} />
              </div>
              <div className="font-semibold text-slate-800 dark:text-slate-200">{title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}