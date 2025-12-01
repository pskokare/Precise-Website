
import React, { useState } from 'react'

export default function Innovation(){
  const [bgImageError, setBgImageError] = useState(false)

  return (
    <div className="bg-white dark:bg-slate-900">
      {/* Hero - compact height with blurred image and centered text */}
      <div className="relative h-48 md:h-80 overflow-hidden rounded-b-2xl border-b border-slate-200 dark:border-slate-700">
        <img
          src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1600&auto=format&fit=crop"
          alt="Innovation"
          className="absolute inset-0 w-full h-full object-cover scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40 grid place-items-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">Why Precise ?</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10">
    
        {/* Second Paragraph */}
        <div className="prose dark:prose-invert max-w-none mb-8">
          <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed mt-4">
            Each one of us at Precise follow the workflow guidelines and this helps us to standardise the process and bring out the best of our capabilities.
          </p>
        </div>

        {/* WHY PRECISE Section */}
        <div className="my-12">
          <div className="max-w-4xl mx-auto">
            {/* Images Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="border-2 border-slate-300 dark:border-slate-600 rounded-xl overflow-hidden bg-white dark:bg-slate-800 p-4">
                <img
                  src="images/whyprecise1.jpg"
                  alt="PRECISE Value Added Solutions"
                  className="w-full h-48 object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
              <div className="border-2 border-slate-300 dark:border-slate-600 rounded-xl overflow-hidden bg-white dark:bg-slate-800 p-4">
                <img
                  src="images/whyprecise2.jpg"
                  alt="PRECISE Proven Processes"
                  className="w-full h-48 object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>

            {/* PRECISE Points with Icons - With Background Image */}
            <div 
              className={`border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-8 md:p-10 shadow-lg relative overflow-hidden ${
                !bgImageError ? "bg-cover bg-center bg-no-repeat" : "bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-800 dark:to-slate-700"
              }`}
              style={
                !bgImageError 
                  ? { backgroundImage: "url('/images/back.png')" }
                  : {}
              }
            >
              {/* Background Image with error handling */}
              {!bgImageError && (
                <img 
                  src="/images/back.png" 
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={() => setBgImageError(true)}
                  style={{ display: 'none' }}
                />
              )}
              
              {/* Overlay for better text readability */}
              <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-[1px]"></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="space-y-6">
                  {/* Value Added Solutions */}
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-700 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Value Added Solutions</h3>
                    </div>
                  </div>

                  {/* Proven Processes */}
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex-shrink-0 w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-700 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Proven Processes with in-house Simulation</h3>
                    </div>
                  </div>

                  {/* Cost and Time commitment */}
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex-shrink-0 w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-purple-700 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Cost and Time commitment</h3>
                    </div>
                  </div>

                  {/* In-house Design & Manufacturing */}
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex-shrink-0 w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-orange-700 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">In-house Design & Manufacturing set-up</h3>
                    </div>
                  </div>

                  {/* Quality tooling's */}
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex-shrink-0 w-12 h-12 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-red-700 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Quality tooling's</h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final Paragraph */}
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">
            Customers and our partners have appreciated our efforts in conceptualising this system and our implementation in the daily
            practice across Precise. We believe that consistent performance is only possible when you decide by the principles that you have
            mutually agreed upon and help us excel in the versatile field of foundry tooling and solutions. We thank our customers,
            stakeholders and employees to have contributed to our effort and have made possible for us to keep on improving our operations
            and in turn serve them better.
          </p>
        </div>
      </div>
    </div>
  )
}