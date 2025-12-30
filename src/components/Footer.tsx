import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Factory, Map, Navigation, Building, PhoneCall, Facebook, Linkedin, Instagram, Twitter } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Company Identity */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-4 mb-4">
              <div className="relative">
                <div className="w-25 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg overflow-hidden">
                  <img src="/images/preciselogo.png" alt="Precise Tools Logo" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">IN</span>
                </div>
              </div>
              <div>l
                <h2 className="text-xl font-bold text-white">PRECISE TOOLS</h2>
                <p className="text-cyan-300 text-sm font-medium">Precision Engineering Since 2012</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              Design & manufacturer of all types of Foundry Patterns, GDC, LPDC Dies, 
              Jigs & fixtures & All types of machining works with CAD/CAM technology.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex space-x-3 mb-4">
              {[
                { icon: Facebook, color: 'hover:bg-blue-600', label: 'Facebook' },
                { icon: Linkedin, color: 'hover:bg-blue-700', label: 'LinkedIn' },
                { icon: Instagram, color: 'hover:bg-pink-600', label: 'Instagram' },
                { icon: Twitter, color: 'hover:bg-sky-500', label: 'Twitter' }
              ].map((social, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="w-9 h-9 bg-gray-800 hover:scale-110 rounded-lg flex items-center justify-center transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-gray-300 hover:text-white" />
                </a>
              ))}
            </div>
            
            {/* ISO Badge */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-900/30 to-cyan-900/30 px-3 py-2 rounded-lg border border-blue-500/20">
              <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">ISO</span>
              </div>
              <div>
                <div className="text-xs text-gray-300">Certified</div>
                <div className="text-sm font-semibold text-white">9001:2015</div>
              </div>
            </div>
          </div>

          {/* Contact Information - Split into two columns */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Registered Office */}
              <div>
                <div className="flex items-center mb-3">
                  <Building className="w-4 h-4 text-blue-400 mr-2" />
                  <h3 className="text-base font-semibold">Registered Office</h3>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-start space-x-3 mb-3">
                    <MapPin className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white mb-1 text-sm">Address</p>
                      <p className="text-gray-300 text-xs leading-relaxed">
                        S. NO. 4A/15B/4C, F- B-304,<br />
                        VASTUPLAZA, KHED,<br />
                        SATARA, MAHARASHTRA – 415002
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <PhoneCall className="w-3 h-3 text-blue-400" />
                    <div>
                      <p className="font-semibold text-white mb-1 text-sm">Contact</p>
                      <p className="text-gray-300 text-xs">+91-9579153784</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Works / Manufacturing Unit */}
              <div>
                <div className="flex items-center mb-3">
                  <Factory className="w-4 h-4 text-cyan-400 mr-2" />
                  <h3 className="text-base font-semibold">Manufacturing Unit</h3>
                </div>
                <div className="bg-gray-800/30 p-4 rounded-xl border-l-4 border-cyan-500">
                  <div className="flex items-start space-x-3">
                    <Navigation className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white mb-1 text-sm">Factory Address</p>
                      <p className="text-gray-300 text-xs leading-relaxed">
                        S.NO.20, 2/1,<br />
                        OPP. MSEB POWER HOUSE,<br />
                        SATARA ROAD, TAL: KOREGAON,<br />
                        SATARA, MAHARASHTRA - 415010
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Contact Bar */}
            <div className="mt-6 bg-gradient-to-r from-blue-900/20 to-cyan-900/20 p-4 rounded-xl border border-blue-500/20">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center">
                    <Mail className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-gray-300 text-xs">Email us at</p>
                    <a 
                      href="mailto:precisetoolsdevp@gmail.com" 
                      className="text-white font-semibold text-sm hover:text-cyan-300 transition-colors"
                    >
                      precisetoolsdevp@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-cyan-600/20 rounded-lg flex items-center justify-center">
                    <Phone className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-gray-300 text-xs">Call us now</p>
                    <a 
                      href="tel:+919579153784" 
                      className="text-white font-semibold text-sm hover:text-cyan-300 transition-colors"
                    >
                      +91-9579153784
                    </a>
                  </div>
                </div>
                
                <button className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                  Get Quote
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-3 md:mb-0 text-center md:text-left">
              <p className="text-gray-500 text-xs">
                © {currentYear} <span className="text-white font-semibold">PRECISE TOOLS</span>. All rights reserved.
              </p>
              <p className="text-gray-600 text-xs mt-1">
                Design & Manufacturer of Precision Tools | Since 2012
              </p>
            </div>
            
            <div className="flex gap-4">
              <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Border */}
      <div className="h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600"></div>
    </footer>
  )
}

export default Footer