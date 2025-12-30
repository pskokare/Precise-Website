import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { ArrowRight, Wrench, Cpu, Shield, Award, Users, Target, Zap, Factory, Globe, CheckCircle, Truck, Eye, Settings, Sparkles, TrendingUp, Clock, Star } from 'lucide-react'
import AnimatedBackground from '../components/AnimatedBackground'
import { useState, useEffect, useRef } from 'react'

const HomePage = () => {
  const { scrollYProgress } = useScroll()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Parallax effect for hero section
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.8])
  
  // Spring animation for smooth mouse follow
  const springConfig = { damping: 25, stiffness: 700 }
  const mouseX = useSpring(mousePosition.x, springConfig)
  const mouseY = useSpring(mousePosition.y, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({
          x: e.clientX - rect.left - rect.width / 2,
          y: e.clientY - rect.top - rect.height / 2
        })
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const stats = [
    { value: '12+', label: 'Years of Excellence', icon: <Award className="w-8 h-8" /> },
    { value: '200+', label: 'Happy Clients', icon: <Users className="w-8 h-8" /> },
    { value: '5000+', label: 'Products Delivered', icon: <Target className="w-8 h-8" /> },
    { value: '24/7', label: 'Support Available', icon: <Zap className="w-8 h-8" /> },
    { value: '15+', label: 'Countries Served', icon: <Globe className="w-8 h-8" /> },
    { value: '50+', label: 'Expert Engineers', icon: <Factory className="w-8 h-8" /> }
  ]

  const capabilities = [
    {
      title: 'Precision Manufacturing',
      description: 'State-of-the-art CNC machining with micron-level accuracy and ISO 9001:2015 certified processes',
      icon: <Cpu className="w-12 h-12" />,
      features: ['5-Axis CNC Machining', '±0.005mm Tolerance', 'Real-time Monitoring', 'Automated Quality Control']
    },
    {
      title: 'Quality Assurance',
      description: 'Comprehensive quality management system with CMM inspection and complete traceability',
      icon: <Shield className="w-12 h-12" />,
      features: ['CMM Inspection', 'Material Testing', 'Surface Analysis', 'Certification Services']
    },
    {
      title: 'Custom Solutions',
      description: 'Tailored engineering solutions designed to meet unique industrial requirements',
      icon: <Wrench className="w-12 h-12" />,
      features: ['Custom Design', 'Rapid Prototyping', 'Engineering Support', 'Technical Consultation']
    },
    {
      title: 'Global Supply Chain',
      description: 'Worldwide distribution network with efficient logistics and timely delivery',
      icon: <Globe className="w-12 h-12" />,
      features: ['Global Distribution', 'Express Shipping', 'Customs Clearance', 'Local Support']
    }
  ]

  const clients = [
    { name: 'TechCorp Industries', logo: '/images/logo1.png' },
    { name: 'AutoParts Ltd', logo: '/images/logo2.png' },
    { name: 'AeroSpace Solutions', logo: '/images/logo3.jpeg' },
    { name: 'Medical Devices Co', logo: '/images/logo4.png' },
    { name: 'Heavy Machinery Inc', logo: '/images/logo5.png' },
    { name: 'Precision Tools Ltd', logo: '/images/logo6.png' },
    { name: 'Industrial Systems', logo: '/images/logo7.png' },
    { name: 'Manufacturing Pro', logo: '/images/logo8.png' },
    { name: 'Steel Works Corp', logo: '/images/logo9.png' },
    { name: 'Engineering Plus', logo: '/images/logo10.png' },
    { name: 'Global Tech Solutions', logo: '/images/logo11.png' },
    { name: 'Metal Works International', logo: '/images/logo12.jpeg' },
    { name: 'Advanced Manufacturing', logo: '/images/logo13.png' },
    { name: 'Precision Engineering Co', logo: '/images/logo14.png' }
  ]

  const companyStory = {
    founded: '1998',
    mission: 'To deliver precision engineering solutions that exceed customer expectations through innovation, quality, and reliability.',
    vision: 'To become the global leader in precision manufacturing, setting industry standards for excellence and sustainability.',
    values: [
      'Quality First',
      'Customer Centric',
      'Innovation Driven',
      'Sustainable Practices',
      'Continuous Improvement'
    ]
  }

  const whyChooseUs = [
    {
      icon: <Settings className="w-6 h-6" />,
      title: 'Competitive Custom Pricing',
      description: 'We provide factory-direct pricing and product customization to ensure cost-effectiveness for your business needs.'
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Reliable On-time Delivery',
      description: 'We are committed to punctual product delivery, helping you meet your deadlines and maintain production schedules.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Advanced Testing',
      description: 'We have invested significantly in advanced testing equipment to ensure the highest quality and reliability of our products.'
    }
  ]

  // Animated Counter Component
  const AnimatedCounter = ({ value, duration = 2 }: { value: string; duration?: number }) => {
    const [count, setCount] = useState(0)
    const [isVisible, setIsVisible] = useState(false)
    const targetValue = parseInt(value.replace(/\D/g, '')) || 0
    const hasPlus = value.includes('+')
    
    useEffect(() => {
      setIsVisible(true)
    }, [])
    
    useEffect(() => {
      if (!isVisible) return
      
      let startTime: number
      let animationFrame: number
      
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
        
        setCount(Math.floor(progress * targetValue))
        
        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate)
        }
      }
      
      animationFrame = requestAnimationFrame(animate)
      
      return () => cancelAnimationFrame(animationFrame)
    }, [isVisible, targetValue, duration])
    
    return (
      <span>
        {count}{hasPlus ? '+' : ''}
      </span>
    )
  }

  return (
    <div className="relative">
      <AnimatedBackground />
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-28 md:pb-28 px-4 relative min-h-[50vh] md:h-[60vh] lg:h-[95vh] flex items-start overflow-hidden -mt-20">
        <div className="max-w-7xl mx-auto w-full px-4">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2 }}
              className="relative z-20"
            >

        <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600/20 to-yellow-400/20 rounded-full mb-8 backdrop-blur-sm border border-white/10"
              >
                <Sparkles className="w-5 h-5 text-yellow-400" />
                <span className="text-black font-medium">Industry Leaders Since 1998</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.4 }}
                className="text-2xl md:text-3xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-gray-900 bg-clip-text text-transparent leading-tight"
              >
                Precision <span className="text-red-600">Engineering</span> for
                <br />Industrial Excellence
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.6 }}
                className="text-sm md:text-base lg:text-xl text-black mb-8 leading-relaxed"
              >
                Leading manufacturer of precision tools and industrial solutions since 1998.
                We combine cutting-edge technology with 25+ years of expertise to deliver
                uncompromising quality and innovation.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative bg-red-600 text-white hover:bg-red-700 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-medium transition-all duration-300 hover:shadow-xl text-lg overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Explore Our Solutions
                    <ArrowRight className="ml-2 sm:ml-3 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-medium transition-all duration-300 hover:shadow-xl text-lg"
                >
                  <span className="relative z-10">Get Quote</span>
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right Side - Image with Glassy Effect */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="relative"
            >
              <div className="relative">
                {/* Glassy Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-blue-700/10 to-blue-600/20 backdrop-blur-md rounded-3xl border border-white/20"></div>
                
                {/* Main Image */}
                <img 
                  src="/images/homeback.jpg" 
                  alt="Precision Engineering" 
                  className="relative z-10 w-full h-auto rounded-3xl object-cover"
                />
                
                {/* Additional Glassy Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-3xl"></div>
                
                {/* Floating Decorative Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-500/30 to-blue-600/30 backdrop-blur-md rounded-full border border-white/20"
                />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-red-500/30 to-red-600/30 backdrop-blur-md rounded-full border border-white/20"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blue Wavy Divider */}
      <div className="relative w-full h-30 -mt-10">
        <svg className="w-full h-full" viewBox="0 0 1200 80" preserveAspectRatio="none">
          <path
            d="M0,20 C150,5 300,5 450,20 C600,35 750,35 900,20 C1050,5 1200,5 1200,20 L1200,60 C1050,75 900,75 750,60 C600,45 450,45 300,60 C150,75 0,75 0,60 Z"
            fill="rgba(59, 130, 246, 0.7)"
          />
          <path
            d="M0,25 C150,10 300,10 450,25 C600,40 750,40 900,25 C1050,10 1200,10 1200,25 L1200,55 C1050,70 900,70 750,55 C600,40 450,40 300,55 C150,70 0,70 0,55 Z"
            fill="rgba(37, 99, 235, 0.8)"
          />
          <path
            d="M0,30 C150,15 300,15 450,30 C600,45 750,45 900,30 C1050,15 1200,15 1200,30 L1200,50 C1050,65 900,65 750,50 C600,35 450,35 300,50 C150,65 0,65 0,50 Z"
            fill="rgba(29, 78, 216, 0.9)"
          />
        </svg>
      </div>

      {/* Company Story Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
              Our <span className="text-blue-600">Story</span>
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto">
              Founded in {companyStory.founded}, we've grown from a small tool manufacturing unit
              to a globally recognized precision engineering company.
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full mt-6"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl md:text-3xl font-bold mb-6 text-gray-900">Our Mission</h3>
              <p className="text-sm md:text-lg text-gray-700 mb-8 leading-relaxed">
                {companyStory.mission}
              </p>

              <h3 className="text-xl md:text-3xl font-bold mb-6 text-gray-900">Our Vision</h3>
              <p className="text-sm md:text-lg text-gray-700 mb-8 leading-relaxed">
                {companyStory.vision}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl md:text-3xl font-bold mb-6 text-gray-900">Core Values</h3>
              <div className="space-y-3">
                {companyStory.values.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 md:p-4 bg-gradient-to-r from-blue-50/50 to-white rounded-lg border border-gray-200 hover:border-blue-200 transition-colors"
                  >
                    <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-blue-600 flex-shrink-0" />
                    <span className="text-base md:text-lg text-gray-800">{value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-blue-600">Achievements</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full"></div>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-4 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <motion.div
                  className="text-blue-600 mb-4 flex justify-center"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  {stat.icon}
                </motion.div>
                <motion.div 
                  className="text-2xl md:text-4xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5, type: "spring" }}
                >
                  <AnimatedCounter value={stat.value} />
                </motion.div>
                <div className="text-xs md:text-base text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
              Our <span className="text-blue-600">Expertise</span> & <span className="text-blue-600">Capabilities</span>
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced manufacturing capabilities powered by cutting-edge technology
              and skilled expertise with ISO 9001:2015 certification.
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full mt-6"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {capabilities.map((capability, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-b from-white to-gray-50 rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-100"
              >
                <motion.div
                  className="text-blue-600 mb-4 md:mb-6"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {capability.icon}
                </motion.div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">{capability.title}</h3>
                <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6">{capability.description}</p>
                <ul className="space-y-2">
                  {capability.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center text-gray-700 text-xs md:text-sm"
                    >
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Clients Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
              Our <span className="text-blue-600">Trusted Clients</span>
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto">
              Proud to partner with leading companies across various industries,
              delivering precision engineering solutions that drive their success.
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full mt-6"></div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 md:gap-6">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-3 md:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-200 flex flex-col items-center justify-center"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="h-8 md:h-12 w-auto mb-2 md:mb-3 object-contain"
                />
                <h3 className="text-xs md:text-xs font-medium text-gray-600 text-center">{client.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 text-gray-900">
              WHY <span className="text-blue-600">CHOOSE</span> PRECISE TOOLS
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl p-4 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex flex-col items-start">
                  {/* Icon with colored background */}
                  <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-4 md:mb-6 ${index === 0 ? 'bg-blue-50' :
                      index === 1 ? 'bg-green-50' :
                        'bg-purple-50'
                    }`}>
                    <div className={`${index === 0 ? 'text-blue-600' :
                        index === 1 ? 'text-green-600' :
                          'text-purple-600'
                      } text-lg md:text-xl`}>
                      {item.icon}
                    </div>
                  </div>

                  {/* Title with red text for the last part */}
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
                    {item.title.split(' ').map((word, i, arr) => (
                      <span key={i} className={i === arr.length - 1 ? 'text-red-600' : ''}>
                        {word}{i < arr.length - 1 ? ' ' : ''}
                      </span>
                    ))}
                  </h3>

                  {/* Description */}
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Decorative line */}
                  <div className={`w-12 h-1 md:w-16 rounded-full mt-4 md:mt-6 ${index === 0 ? 'bg-blue-600' :
                      index === 1 ? 'bg-green-600' :
                        'bg-purple-600'
                    }`}></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
