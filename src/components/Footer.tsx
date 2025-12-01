import React from 'react'
import { Facebook, Instagram, Linkedin } from 'lucide-react'

export default function Footer(){
  return (
    <footer id="contact" className="relative overflow-hidden bg-slate-800 text-slate-200 mt-8 py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Left: Logo + About */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <button
                type="button"
                aria-label="Scroll to top"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group focus:outline-none"
                title="Back to top"
              >
                <img
                  src="/images/preciselogo.jpg"
                  alt="Precise Logo"
                  className="h-20 md:h-24 w-auto object-contain bg-white p-2 rounded-lg shadow-md cursor-pointer transition group-hover:shadow-lg"
                  loading="lazy"
                />
              </button>
            </div>
            <p className="text-slate-300 leading-relaxed mt-6">
              Precise is a trusted partner for tooling, dies, fixtures, and foundry solutions. We combine
              engineering expertise with modern manufacturing to deliver reliable, high‑quality outcomes.
            </p>
            <p className="text-slate-300 leading-relaxed mt-2">
              Our agile approach, quality focus, and on-time delivery help customers turn ideas into robust
              industrial products.
            </p>
          </div>

          {/* Right: Contact Details */}
          <div>
            <h3 className="text-slate-100 text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-slate-300">
              <p className="flex items-center gap-2"><span>📧</span><a href="mailto:precisetoolsdevp@gmail.com" className="hover:text-teal-400">precisetoolsdevp@gmail.com</a></p>
              <p className="flex items-center gap-2"><span>📧</span><a href="mailto:precisetoolsdevp@gmail.com" className="hover:text-teal-400">+91-9579153784</a></p>
              <p className="flex items-start gap-2"><span>🏭</span><span><strong className="text-slate-100">WORKS:</strong><br/>S.No.20/2/1, Near MSEB Power House, Padali, Satarroad, Tal-Koregaon, Dist-Satara, 415010</span></p>
              <p className="flex items-start gap-2"><span>🏢</span><span><strong className="text-slate-100">REG.OFFICE:</strong><br/>S.No.4A/15B/4C, Vastuplaza, F B-304, Pirwadi, Satara-415002</span></p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4 text-slate-300">
          <a href="#" aria-label="Facebook" className="p-2.5 rounded-full bg-white border border-slate-200 hover:shadow-[0_0_14px_rgba(24,119,242,0.25)] transition-all"><Facebook size={18} className="text-[#1877F2]" /></a>
          <a href="#" aria-label="Instagram" className="p-2.5 rounded-full bg-white border border-slate-200 hover:shadow-[0_0_14px_rgba(228,64,95,0.25)] transition-all"><Instagram size={18} className="text-[#E4405F]" /></a>
          <a href="#" aria-label="LinkedIn" className="p-2.5 rounded-full bg-white border border-slate-200 hover:shadow-[0_0_14px_rgba(10,102,194,0.25)] transition-all"><Linkedin size={18} className="text-[#0A66C2]" /></a>
        </div>

        <div className="text-center text-slate-400 border-t border-slate-700 mt-8 pt-4">
          © 2025 Precise. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
