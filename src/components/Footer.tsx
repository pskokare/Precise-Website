import React from 'react'

export default function Footer(){
  return (
    <footer id="contact" className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-12 relative z-10">
        <div>
          <h3 className="text-brand-light text-xl font-semibold mb-6 relative pb-3 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-brand-light after:to-transparent">Quick Links</h3>
          <ul className="space-y-3 text-slate-300">
            <li><a className="hover:text-brand-light transition" href="#about">About Us</a></li>
            <li><a className="hover:text-brand-light transition" href="#innovation">Innovation</a></li>
            <li><a className="hover:text-brand-light transition" href="#clients">Clients</a></li>
            <li><a className="hover:text-brand-light transition" href="#contact">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-brand-light text-xl font-semibold mb-6 relative pb-3 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-brand-light after:to-transparent">Business Areas</h3>
          <ul className="space-y-3 text-slate-300">
            <li>Dies Making</li>
            <li>Jig & Fixtures Manufacturing</li>
            <li>Foundry Tooling</li>
            <li>Prototyping</li>
            <li>Rubber Moulds Manufacturing</li>
          </ul>
        </div>
        <div>
          <h3 className="text-brand-light text-xl font-semibold mb-6 relative pb-3 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-brand-light after:to-transparent">Contact Us</h3>
          <p className="text-slate-300 mb-3">📧 precisetoolsdevp@gmail.com</p>
          <p className="text-slate-300 mb-3">🏭 <strong>WORKS:</strong> S.No.20/2/1, Near MSEB Power House, Padali, Satarroad, Tal-Koregaon, Dist-Satara, 415010</p>
          <p className="text-slate-300">🏢 <strong>REG.OFFICE:</strong> S.No.4A/15B/4C, Vastuplaza, F B-304, Pirwadi, Satara-415002</p>
        </div>
      </div>
      <div className="text-center text-slate-400 border-t border-white/10 mt-10 pt-8">© 2025 Precise Tools. All Rights Reserved.</div>
    </footer>
  )
}
