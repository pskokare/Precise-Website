import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ]


  return (
    <>
 

      {/* Main Navigation Bar */}
      <nav className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-gradient-to-r from-white/40 to-white/30 backdrop-blur-2xl shadow-xl border-b border-white/30' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 md:space-x-3 group">
              <div className={`w-25 h-12 md:w-25 md:h-16 ${isScrolled ? 'bg-white/80 backdrop-blur-sm' : 'bg-white/90'} rounded-lg flex items-center justify-center overflow-hidden shadow-sm`}>
                <img 
                  src="/images/preciselogo.png" 
                  alt="Precise Tools" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const imgElement = e.target as HTMLImageElement;
                    imgElement.onerror = null;
                    imgElement.style.display = 'none';
                    imgElement.parentElement!.innerHTML = '<div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center"><span class="text-white font-bold">PT</span></div>';
                  }}
                />
              </div>
              <div className="hidden md:block">
                <p className={`${isScrolled ? 'text-gray-800' : location.pathname === '/' ? 'text-black' : 'text-white'} text-sm`}>Precision Engineering</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <div key={item.name} className="relative">
                  <Link
                    to={item.path}
                    className={`px-2 py-3 text-lg font-medium transition-all duration-200 ${
                      location.pathname === item.path
                        ? 'text-blue-600' 
                        : isScrolled ? 'text-gray-800 hover:text-blue-600' : 'text-gray-900 hover:text-blue-600'
                    }`}
                  >
                    {item.name}
                    <div className={`absolute bottom-0 left-0 right-0 h-1 bg-blue-600 transform transition-all duration-200 ${
                      location.pathname === item.path
                        ? 'scale-x-100' 
                        : 'scale-x-0 hover:scale-x-100'
                    }`} />
                  </Link>
                </div>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden ${isScrolled ? 'text-gray-800' : 'text-gray-900'} hover:text-blue-600 transition-colors p-2.5`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className={`lg:hidden transition-all duration-300 ${
            isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}>
            <div className="bg-white/95 backdrop-blur-xl shadow-xl rounded-xl mt-4 py-4 border border-white/30">
              {navItems.map((item) => (
                <div key={item.name} className="border-b border-gray-200 last:border-b-0">
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-6 py-4 text-lg font-medium ${
                      location.pathname === item.path 
                        ? 'text-blue-600' 
                        : 'text-gray-800 hover:text-blue-600'
                    }`}
                  >
                    {item.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Fixed Social Media Icons */}
      <div className="fixed top-24 right-2 md:right-4 z-40 flex flex-col gap-2">
        <a 
          href="https://facebook.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-gray-200 hover:bg-blue-600 hover:text-white transition-all duration-300 group"
        >
          <Facebook className="w-4 h-4 md:w-5 md:h-5 text-gray-700 group-hover:text-white" />
        </a>
        <a 
          href="https://twitter.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-gray-200 hover:bg-sky-500 hover:text-white transition-all duration-300 group"
        >
          <Twitter className="w-4 h-4 md:w-5 md:h-5 text-gray-700 group-hover:text-white" />
        </a>
        <a 
          href="https://linkedin.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-gray-200 hover:bg-blue-700 hover:text-white transition-all duration-300 group"
        >
          <Linkedin className="w-4 h-4 md:w-5 md:h-5 text-gray-700 group-hover:text-white" />
        </a>
        <a 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-gray-200 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:text-white transition-all duration-300 group"
        >
          <Instagram className="w-4 h-4 md:w-5 md:h-5 text-gray-700 group-hover:text-white" />
        </a>
      </div>
    </>
  )
}

export default Navbar