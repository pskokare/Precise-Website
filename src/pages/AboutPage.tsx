import { motion } from 'framer-motion'
import { Award, Target, Users, Globe, Clock, CheckCircle, Factory, Cpu, Gauge, Shield, Zap, Heart } from 'lucide-react'

const AboutPage = () => {
  const stats = [
    { icon: <Award className="w-8 h-8" />, number: '12+', label: 'Years of Excellence' },
    { icon: <Users className="w-8 h-8" />, number: '200+', label: 'Satisfied Clients' },
    { icon: <Factory className="w-8 h-8" />, number: '5000+', label: 'Tools Delivered' },
    { icon: <CheckCircle className="w-8 h-8" />, number: '99.8%', label: 'Quality Accuracy' }
  ]

  const capabilities = [
    {
      icon: <Cpu className="w-6 h-6" />,
      title: 'CAD/CAM Technology',
      description: 'Advanced CAD/CAM systems for precision design and manufacturing'
    },
    {
      icon: <Factory className="w-6 h-6" />,
      title: 'Tool Manufacturing',
      description: 'Foundry Patterns, GDC/PDC dies, Press Tools, Plastic Moulds & Jigs-Fixtures'
    },
    {
      icon: <Gauge className="w-6 h-6" />,
      title: 'Simulation',
      description: 'Yield improvement through in-house simulation technology'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Quality Assurance',
      description: 'Dimensional accuracy and high-quality finish guaranteed'
    }
  ]

  const benefits = [
    { icon: '₹', text: 'Lowest Tool Manufacturing Cost' },
    { icon: '✨', text: 'High Quality Finish' },
    { icon: '📏', text: 'Dimensional Accuracy' },
    { icon: '📈', text: 'Yield Improvement through Simulation' },
    { icon: '⏳', text: 'Long Functional Tool Life' },
    { icon: '💲', text: 'Genuine & Nominal Pricing' }
  ]

  return (
    <div className="pt-0 min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Background Image */}
      <section className="pt-32 pb-16 md:pt-28 md:pb-28 px-4 relative min-h-[50vh] md:h-[60vh] lg:h-[80vh] flex items-start overflow-hidden -mt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/images/aboutpageback.jpg" 
            alt="About Page Background" 
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay for text readability */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Since 2012 Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block"
            >
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full text-sm font-bold shadow-2xl backdrop-blur-sm">
                Since 2012
              </span>
            </motion.div>
            
            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-gray-900 bg-clip-text text-transparent leading-tight drop-shadow-2xl"
            >
              Precision <span className="text-blue-400 drop-shadow-lg">Redefined</span>
            </motion.h1>
            
            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-base md:text-lg lg:text-xl text-white max-w-4xl mx-auto leading-relaxed drop-shadow-lg"
            >
              Leaders in design, manufacturing, and supplying high-quality tooling through advanced CAD/CAM technology.
            </motion.p>
            
            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-8"
            >
              <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md px-6 py-3 rounded-full shadow-2xl border border-white/30">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span className="text-lg font-semibold text-white">Innovating Tooling Solutions Since 2012</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Light Green Wavy Divider */}
      <div className="relative w-full h-24 -mt-8">
        <svg className="w-full h-full" viewBox="0 0 1200 96" preserveAspectRatio="none">
          <path d="M0,24 C150,12 300,12 450,24 C600,36 750,36 900,24 C1050,12 1200,12 1200,24 L1200,72 C1050,84 900,84 750,72 C600,60 450,60 300,72 C150,84 0,84 0,72 Z" fill="rgba(134, 239, 172, 0.7)" />
          <path d="M0,30 C150,18 300,18 450,30 C600,42 750,42 900,30 C1050,18 1200,18 1200,30 L1200,66 C1050,78 900,78 750,66 C600,54 450,54 300,66 C150,78 0,78 0,66 Z" fill="rgba(74, 222, 128, 0.8)" />
          <path d="M0,36 C150,24 300,24 450,36 C600,48 750,48 900,36 C1050,24 1200,24 1200,36 L1200,60 C1050,72 900,72 750,60 C600,48 450,48 300,60 C150,72 0,72 0,60 Z" fill="rgba(34, 197, 94, 0.9)" />
        </svg>
      </div>

      {/* Stats Section with Cards */}
      <section className="py-16 px-4 -mt-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative p-6 bg-white rounded-2xl shadow-lg border border-gray-100 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-blue-600/5 to-blue-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="text-blue-600 mb-4 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3">
                  About Our Company
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">
                  Excellence in <span className="text-blue-600">Precision Tooling</span>
                </h2>
                
                <div className="space-y-6">
                  <p className="text-lg text-gray-600">
                    <strong>Precise Tools</strong> is engaged in design, manufacturing and supplying a vast gamut of high quality tooling through advanced CAD/CAM technology.
                  </p>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-blue-50 p-6 rounded-xl border-l-4 border-blue-600">
                      <h3 className="font-bold text-gray-900 mb-3 text-lg">Our Manufacturing Facility</h3>
                    <p className="text-gray-700">
                      Fully equipped with state-of-the-art machinery capable of creating the most intricate and complex tooling including:
                    </p>
                    <ul className="mt-3 space-y-2">
                      {['Foundry Patterns', 'GDC/PDC Dies', 'Press Tools', 'Plastic Moulds', 'Jigs-Fixtures Equipment'].map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-white shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <Target className="w-8 h-8 text-blue-400" />
                  <h3 className="text-2xl font-bold">Key Advantages</h3>
                </div>
                
                <div className="grid grid-cols-1 gap-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-4 p-4 bg-white/10 rounded-lg backdrop-blur-sm"
                    >
                      <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center">
                        <span className="text-lg">{benefit.icon}</span>
                      </div>
                      <span className="font-medium">{benefit.text}</span>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-8 pt-6 border-t border-white/20">
                  <p className="text-sm text-gray-300">
                    <Heart className="w-4 h-4 inline mr-2 text-blue-400" />
                    Client satisfaction is our prime concern. We provide unparalleled quality tooling & services at genuine, nominal pricing.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold mb-4">
              Our Expertise
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Manufacturing <span className="text-blue-600">Capabilities</span>
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              State-of-the-art infrastructure equipped to handle complex and intricate tooling requirements
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((capability, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-blue-600/10 to-blue-600/10 rounded-2xl transform -rotate-12 group-hover:rotate-0 transition-transform duration-300"></div>
                  <div className="relative w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-white">
                      {capability.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                    {capability.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {capability.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Invitation Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-20 bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="p-10 md:p-12 text-center text-white">
              <Globe className="w-16 h-16 mx-auto mb-6 opacity-80" />
              <h3 className="text-3xl font-bold mb-4">
                Visit Our Infrastructure
              </h3>
              <p className="text-xl mb-6 max-w-2xl mx-auto opacity-90">
                We invite you to explore our state-of-the-art manufacturing facility at your convenience
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full font-semibold">
                  Any Time • Any Day
                </div>
                <div className="px-6 py-3 bg-white text-blue-600 rounded-full font-bold">
                  Schedule Your Visit
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-blue-50 via-white to-blue-50 p-10 rounded-3xl shadow-xl border border-gray-200"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full mb-8">
              <Shield className="w-5 h-5 text-white" />
              <span className="text-white font-semibold">Our Commitment</span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
              Client Satisfaction is Our <span className="text-blue-600">Prime Concern</span>
            </h3>
            
            <div className="space-y-6 text-gray-700 text-lg">
              <p>
                We strive to provide <strong>unparalleled and exclusive quality tooling & services</strong>, 
                ensuring solutions match your exact requirements.
              </p>
              <p className="text-xl font-semibold text-gray-900">
                Genuine Quality • Nominal Pricing • Unmatched Precision
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage