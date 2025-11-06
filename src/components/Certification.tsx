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
          className="absolute inset-0 w-full h-full object-cover scale-105 blur-sm"
          loading="lazy"
        />
        <div className="absolute inset-0 backdrop-blur-sm bg-black/40 grid place-items-center">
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

        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-6">CERTIFICATION</h2>

        <div className="prose dark:prose-invert max-w-none space-y-4 mb-10">
          <p>
            Over the years Alpha has stood with foundries and other manufacturers to help their partners meet the stringent requirements of manufacturing sectors.
            Consistent dedication has been an important asset at Alpha and at all instances we have streamlined our processes to meet the customer requirements.
            This has brought appreciation from our esteemed customers on the quality and reliability of our products and services.
          </p>
          <p>
            Alpha has received "Supplier of the Year" awards from multiple esteemed organisations, and we have strengthened our systems and support through the years.
            This recognition has put Alpha at the lead in the tooling suppliers worldwide and has motivated us to innovate new manufacturing standards.
          </p>
          <p>
            Based on our firm hold in precision, reliability and efficient service, we have earned the confidence of our customers in India and abroad across diverse domains.
            These partnerships have helped us learn how to handle turnkey projects, develop better processes and deliver consistent value to our customers.
          </p>
          <p>
            Industry standard quality certifications and professional management systems guide our operations, with safety regarded as the topmost principle in Alpha's work culture.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {highlights.map(({icon: Icon, title}) => (
            <div key={title} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-300 grid place-items-center">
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
