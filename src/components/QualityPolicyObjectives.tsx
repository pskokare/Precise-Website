import React from 'react'
import { ShieldCheck, Clock, Headphones, Lightbulb, User, MessageSquare, Target, Award, Star } from 'lucide-react'

export default function QualityPolicyObjectives(){
  return (
    <div className="py-16 md:py-20 bg-gradient-to-br from-slate-100 via-blue-100/40 to-emerald-100/30 dark:from-slate-800 dark:via-blue-900/20 dark:to-emerald-900/20">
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
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-700 dark:text-slate-300 max-w-3xl mx-auto text-lg">
            Committed to excellence through stringent quality standards and customer-centric approach
          </p>
        </div>

        {/* Quality Policy Section */}
        <div className="mb-16">
          <h4 className="text-2xl md:text-3xl font-bold text-slate-400 dark:text-white mb-8 text-center">
            Our Quality Commitment
          </h4>
          
          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl p-8 border border-slate-300 dark:border-slate-600 shadow-md">
            <p className="text-slate-800 dark:text-slate-300 leading-relaxed text-lg text-justify">
              Precise Tools operates in industry sectors which are dynamic and demand stringent quality requirements. Over the recent years, while keeping our focus on quality, we have attempted to raise the bar of the quality standards that can be achieved. We believe that quality is our duty and one of the most fundamental.
            </p>
          </div>
        </div>

        {/* Quality Vision 2020 */}
        <div className="mb-16">
          <div className="relative bg-gradient-to-r from-blue-100 to-emerald-100 dark:from-blue-900/30 dark:to-emerald-900/30 rounded-2xl p-8 border border-blue-300 dark:border-blue-600/50 shadow-md">
            <div className="absolute top-4 right-4">
              <Target className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-blue-900 dark:text-blue-100 mb-4">Quality Vision 2020</h3>
            <p className="text-slate-800 dark:text-slate-300 leading-relaxed text-justify">
              We aspire to be the most trusted and preferred partner to leading product developers across India and support them with our expertise in foundry tooling and dies. Defence and farm equipment will be a focus sector and we look forward to serving India in these foundational areas. Precise will also navigate around the globe in search of markets which give an opportunity to work on international projects and bring attention to the superior Indian product quality.
            </p>
          </div>
        </div>

        {/* Customer Centric Objectives */}
        <div className="mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-10 text-center">
            Customer Centric Objectives
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {/* PRECISEDEPEND */}
            <div className="group relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
              <div className="relative bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl border border-slate-300 dark:border-slate-600 p-6 shadow-md hover:shadow-lg transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Clock size={24} className="text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">PRECISEDEPEND</h4>
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-4 font-medium">On time delivery. Reliability. Always.</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <ShieldCheck size={18} className="text-blue-500 flex-shrink-0" />
                    <span>Delivery Commitment</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <Headphones size={18} className="text-blue-500 flex-shrink-0" />
                    <span>Technical Support</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <Lightbulb size={18} className="text-blue-500 flex-shrink-0" />
                    <span>Innovative Approach</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* PRECISEONE */}
            <div className="group relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
              <div className="relative bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl border border-slate-300 dark:border-slate-600 p-6 shadow-md hover:shadow-lg transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                    <User size={24} className="text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">PRECISEONE</h4>
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-4 font-medium">One contact person. Directly. Exactly.</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <User size={18} className="text-emerald-500 flex-shrink-0" />
                    <span>Single point of contact</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <MessageSquare size={18} className="text-emerald-500 flex-shrink-0" />
                    <span>Clear and short communications</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <ShieldCheck size={18} className="text-emerald-500 flex-shrink-0" />
                    <span>Easy decision making</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* PRECISEAGILE */}
            <div className="group relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
              <div className="relative bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl border border-slate-300 dark:border-slate-600 p-6 shadow-md hover:shadow-lg transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Lightbulb size={24} className="text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">PRECISEAGILE</h4>
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-4 font-medium">Active to requests. Flexible. Swift.</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <MessageSquare size={18} className="text-amber-500 flex-shrink-0" />
                    <span>Quick response to changes</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <Headphones size={18} className="text-amber-500 flex-shrink-0" />
                    <span>Expert guidance online and offline</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-800 dark:text-slate-300">
                    <ShieldCheck size={18} className="text-amber-500 flex-shrink-0" />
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
            <Award className="text-blue-600" size={20} />
            <span className="text-sm text-slate-800 dark:text-slate-300 font-medium">
              Excellence in every detail, commitment in every delivery
            </span>
            <Star className="text-amber-500" size={16} />
          </div>
        </div>
      </div>
    </div>
  )
}