import React from 'react'
import { Target, Flag, Users, Lightbulb, ArrowRight } from 'lucide-react'

export default function VisionMission(){
  return (
    <div className="py-16 md:py-20 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Minimal Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-12">
          <span className="text-slate-500 dark:text-slate-400">About Us</span>
          <ArrowRight size={14} className="text-slate-400" />
          <span className="font-medium text-slate-700 dark:text-slate-200">Vision & Mission</span>
        </div>

        {/* Clean Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Vision & Mission
          </h2>
          <div className="w-20 h-1 bg-slate-300 dark:bg-slate-600 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-300 mt-6 max-w-2xl mx-auto">
            Guiding principles that drive our commitment to excellence and innovation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-10">
          {/* Vision Card - Professional */}
          <div className="group">
            <div className="relative bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-300 h-full">
              {/* Icon Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center border border-blue-100 dark:border-blue-800/30">
                  <Target className="text-blue-600 dark:text-blue-400" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">VISION</h3>
                  <div className="w-12 h-0.5 bg-blue-500 mt-2 rounded-full" />
                </div>
              </div>

              {/* Vision Content */}
              <div className="space-y-6">
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                  Through sustainable measures, create value for the customer, enhance the quality of life across the workforce and help spearhead Precise as a leader in the domains where we operate.
                </p>
                
                {/* Key Points */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-sm">Sustainable value creation</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-sm">Workforce quality enhancement</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-sm">Industry leadership</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission Card - Professional */}
          <div className="group">
            <div className="relative bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-300 h-full">
              {/* Icon Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center border border-emerald-100 dark:border-emerald-800/30">
                  <Flag className="text-emerald-600 dark:text-emerald-400" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">MISSION</h3>
                  <div className="w-12 h-0.5 bg-emerald-500 mt-2 rounded-full" />
                </div>
              </div>

              {/* Mission Content */}
              <div className="space-y-8">
                {/* Corporate Statement */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Users size={18} className="text-slate-600 dark:text-slate-400" />
                    <h4 className="font-semibold text-slate-800 dark:text-slate-200">CORPORATE STATEMENT</h4>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-justify">
                    Consistent with the vision and values of Precise, we strive to strengthen Precise's industrial base through effective utilization of workforce and materials. The means envisaged to achieve this are cutting edge technology and high productivity, consistent with modern management practices.
                  </p>
                </div>

                {/* Internal Statement */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Lightbulb size={18} className="text-slate-600 dark:text-slate-400" />
                    <h4 className="font-semibold text-slate-800 dark:text-slate-200">INTERNAL STATEMENT</h4>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-justify">
                    To create a work environment which reaffirms the faith of the workforce in the core values of the company and provide a sustainable setting in which everyone feels united towards the goal of serving the needs of the customer.
                  </p>
                </div>

                {/* Mission Principles */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <div className="text-center">
                    <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-sm font-bold text-slate-600 dark:text-slate-400">I</span>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Integrity</div>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-sm font-bold text-slate-600 dark:text-slate-400">I</span>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Innovation</div>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-sm font-bold text-slate-600 dark:text-slate-400">E</span>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
          
        </div>
      </div>
    
  )
}