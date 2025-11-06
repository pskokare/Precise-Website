import React from 'react'
import { Target, Flag } from 'lucide-react'

export default function VisionMission(){
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
      <div className="text-sm text-slate-500 dark:text-slate-400 mb-6">About Us &gt; Vision & Mission</div>
      <h2 className="section-title mb-10">Vision & Mission</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 grid place-items-center">
              <Target size={20} />
            </div>
            <h3 className="text-xl font-semibold">VISION</h3>
          </div>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            Through sustainable measures, create value for the customer, enhance the quality of life across the workforce and help spearhead Alpha as a leader in the domains where we operate.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300 grid place-items-center">
              <Flag size={20} />
            </div>
            <h3 className="text-xl font-semibold">MISSION</h3>
          </div>
          <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed">
            <p className="font-semibold">CORPORATE STATEMENT</p>
            <p>
              Consistent with the vision and values of Alpha, we strive to strengthen Alpha’s industrial base through effective utilization of workforce and materials. The means envisaged to achieve this are cutting edge technology and high productivity, consistent with modern management practices. Alpha recognizes that while honesty and integrity are essential ingredients of a strong and stable enterprise, profitability provides the main spark for economic activity. Alpha seeks to scale the heights of reliability and trust in the view of customers and the industry it serves.
            </p>
            <p className="font-semibold">INTERNAL STATEMENT</p>
            <p>
              To create a work environment which reaffirms the faith of the workforce in the core values of the company and provide a sustainable setting in which everyone feels united towards the goal of serving the needs of the customer. Imbibe a sense of responsibility and ownership in each stakeholder of the company and motivate innovative thinking across the workforce.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
