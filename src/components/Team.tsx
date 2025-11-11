import React from 'react'
import { Shield, CheckCircle2, Zap, Users } from 'lucide-react'

export default function Team(){
  return (
    <div className="bg-white dark:bg-slate-900">
      <div className="relative h-48 md:h-56 overflow-hidden rounded-b-2xl border-b border-slate-200 dark:border-slate-700">
        <img
          src="/images/team.jpg"
          alt="Meet Our Team"
          className="absolute inset-0 w-full h-full object-cover scale-105 blur-sm"
          loading="lazy"
        />
        <div className="absolute inset-0 backdrop-blur-sm bg-black/20 grid place-items-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">MEET OUR TEAM</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="text-sm text-slate-500 dark:text-slate-400 mb-6">About Us &gt; Meet Our Team</div>
        {/* <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-6">MEET OUR TEAM</h2> */}
        <h3 className="text-xl md:text-2xl font-semibold text-sky-600 mb-6">One Team - One Goal</h3>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
          Precise has grown from an entrepreneurial stage in the 90’s to a steadfast organisation today owing to its foundational strength – a united team. Forged by the thinking of the leadership and team equally we have pursued our quest of equal opportunity in building this organisation. We believe each individual has unique skills and strategies which they can contribute to the team if provided with a supportive environment. This approach helps create a synergistic team that consciously takes effort to tackle any challenge Precise encounters.
        </p>

        <h4 className="mt-10 text-lg font-semibold text-slate-900 dark:text-white">Our values</h4>
        <div className="mt-6 grid sm:grid-cols-2 gap-5 max-w-4xl">
          <div className="flex items-start gap-3">
            <Shield className="text-sky-600 mt-1" size={20} />
            <div>
              <div className="font-semibold">Integrity</div>
              <div className="text-slate-600 dark:text-slate-300">We will be fair to the business practices, honest to our team-members and clients, respect our team and have a transparent interaction.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-sky-600 mt-1" size={20} />
            <div>
              <div className="font-semibold">Responsibility</div>
              <div className="text-slate-600 dark:text-slate-300">We take ownership of our duties and try to build a work environment where our co-workers feel free to own up to their duties.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Zap className="text-sky-600 mt-1" size={20} />
            <div>
              <div className="font-semibold">Agility</div>
              <div className="text-slate-600 dark:text-slate-300">We believe in providing quick solutions to our customers by moving quickly and take efforts to save valuable time and resources.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Users className="text-sky-600 mt-1" size={20} />
            <div>
              <div className="font-semibold">Unity</div>
              <div className="text-slate-600 dark:text-slate-300">We will invest in ourselves and co-workers to enable continuous learning, and build caring and collaborative relationships based on trust and mutual respect.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
