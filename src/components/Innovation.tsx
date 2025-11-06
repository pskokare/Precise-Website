import React from 'react'

export default function Innovation(){
  return (
    <div className="bg-white dark:bg-slate-900">
      {/* Hero - compact height with blurred image and centered text */}
      <div className="relative h-48 md:h-56 overflow-hidden rounded-b-2xl border-b border-slate-200 dark:border-slate-700">
        <img
          src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1600&auto=format&fit=crop"
          alt="Innovation"
          className="absolute inset-0 w-full h-full object-cover scale-105 blur-sm"
          loading="lazy"
        />
        <div className="absolute inset-0 backdrop-blur-sm bg-black/40 grid place-items-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">INNOVATION</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {/* Breadcrumb */}
        <div className="text-sm text-slate-500 dark:text-slate-400 mb-6">About Us &gt; Innovation</div>
        
        {/* Main Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8">INNOVATION</h2>

        {/* First Paragraph */}
        <div className="prose dark:prose-invert max-w-none mb-8">
          <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">
            Alpha has always regarded continuous improvement a virtue since inception and we have upgraded our processes by
            taking valuable feedback from customers and ingenious inputs from research and industry. This has helped us remain at the
            forefront of the leading industry and a preferred choice of customers.
          </p>
        </div>

        {/* Second Paragraph */}
        <div className="prose dark:prose-invert max-w-none mb-12">
          <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">
            With experience gathered over the years from our partnerships with esteemed customers and the learning experiences from
            challenging projects we have optimised our operations using the Workflow principles to ensure a steady and efficient operation
            across Alpha.
          </p>
          <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed mt-4">
            Each one of us at Alpha follow the workflow guidelines and this helps us to standardise the process and bring out the best of our capabilities.
          </p>
        </div>

        {/* Workflow grid - 6 items as in screenshot */}
        <div className="mt-12 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {[
              'Understanding Requirements',
              'Project management',
              'Development & Designing',
              'Planning & manufacturing',
              'Sampling & testing',
              'Process development'
            ].map((step, index) => (
              <div
                key={index}
                className="rounded-xl border-2 border-slate-300 dark:border-slate-600 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 p-6 text-center font-semibold text-slate-800 dark:text-slate-200 hover:shadow-lg transition-shadow duration-300 min-h-[120px] flex items-center justify-center"
              >
                <span className="text-sm md:text-base leading-tight">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Final Paragraph */}
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">
            Customers and our partners have appreciated our efforts in conceptualising this system and our implementation in the daily
            practice across Alpha. We believe that consistent performance is only possible when you decide by the principles that you have
            mutually agreed upon and help us excel in the versatile field of foundry tooling and solutions. We thank our customers,
            stakeholders and employees to have contributed to our effort and have made possible for us to keep on improving our operations
            and in turn serve them better.
          </p>
        </div>
      </div>
    </div>
  )
}