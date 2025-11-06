import React from 'react'
import { ShieldCheck, Clock, Headphones, Lightbulb, User, MessageSquare } from 'lucide-react'

export default function QualityPolicyObjectives(){
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
      <div className="text-sm text-slate-500 dark:text-slate-400 mb-6">About Us  &gt;  Quality Policy & Objectives</div>
      <h2 className="section-title">Quality Policy</h2>

      <div className="prose dark:prose-invert max-w-none mt-6">
        <p>
          Alpha Dies & Pattern (I) Pvt. Ltd. operates in industry sectors which are dynamic and demand stringent quality requirements. Over the recent years while keeping our focus on quality we have attempted to raise the bar of the quality standard that can be achieved. We believe that Quality is our duty and one of the most fundamental.
        </p>
      </div>

      <div className="mt-10 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-900">
        <h3 className="text-xl font-semibold mb-2 text-brand">Quality vision 2020</h3>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
          We aspire to be the most trusted and preferred partner to leading product developers over India and support them with our expertise in foundry toolings and dies. Defence and farm equipment will be a focus-sector and we look forward to serving India in these foundational areas. Alpha will also navigate around the globe in search of markets which give an opportunity to work on international projects to bring attention of customers to the superior indian product quality.
        </p>
      </div>

      <h3 className="text-2xl font-bold mt-12 mb-6">Customer Centric Objectives</h3>

      <div className="grid md:grid-cols-3 gap-6">
        {/* ALPHADEPEND */}
        <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 grid place-items-center">
              <Clock size={20} />
            </div>
            <h4 className="text-lg font-semibold">ALPHADEPEND</h4>
          </div>
          <p className="text-slate-700 dark:text-slate-300 mb-4">On time delivery. Reliability. Always.</p>
          <ul className="space-y-2 text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2"><ShieldCheck className="mt-0.5" size={16}/> Delivery Commitment</li>
            <li className="flex items-start gap-2"><Headphones className="mt-0.5" size={16}/> Technical Support</li>
            <li className="flex items-start gap-2"><Lightbulb className="mt-0.5" size={16}/> Innovative Approach</li>
          </ul>
        </div>

        {/* ALPHAONE */}
        <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300 grid place-items-center">
              <User size={20} />
            </div>
            <h4 className="text-lg font-semibold">ALPHAONE</h4>
          </div>
          <p className="text-slate-700 dark:text-slate-300 mb-4">One contact person. Directly. Exactly.</p>
          <ul className="space-y-2 text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2"><User className="mt-0.5" size={16}/> Single point of contact</li>
            <li className="flex items-start gap-2"><MessageSquare className="mt-0.5" size={16}/> Clear and short communications</li>
            <li className="flex items-start gap-2"><ShieldCheck className="mt-0.5" size={16}/> Easy decision making</li>
          </ul>
        </div>

        {/* ALPHAAGILE */}
        <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300 grid place-items-center">
              <Lightbulb size={20} />
            </div>
            <h4 className="text-lg font-semibold">ALPHAAGILE</h4>
          </div>
          <p className="text-slate-700 dark:text-slate-300 mb-4">Active to requests. Flexible. Swift.</p>
          <ul className="space-y-2 text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2"><MessageSquare className="mt-0.5" size={16}/> Quick response to changes</li>
            <li className="flex items-start gap-2"><Headphones className="mt-0.5" size={16}/> Expert guidance online and offline</li>
            <li className="flex items-start gap-2"><ShieldCheck className="mt-0.5" size={16}/> Agile to customer needs</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
