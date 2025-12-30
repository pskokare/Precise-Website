import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, Settings, Wrench, Hammer, Zap, Shield, Users, Clock } from 'lucide-react'

const ServicesPage = () => {
  const [activeService, setActiveService] = useState<number | null>(null)

  const services = [
    {
      id: 1,
      icon: <Cpu className="w-12 h-12" />,
      title: 'CNC Machining',
      description: 'Precision CNC machining services with advanced 5-axis capabilities',
      features: [
        '5-Axis CNC Machining',
        'Tolerance up to ±0.005mm',
        'Multi-axis simultaneous operation',
        'Automated tool changing',
        'Real-time monitoring'
      ],
      image: '/images/facility1.jpg'
    },
    {
      id: 2,
      icon: <Settings className="w-12 h-12" />,
      title: 'Metal Fabrication',
      description: 'Comprehensive metal fabrication solutions for industrial applications',
      features: [
        'Custom fabrication',
        'Welding services',
        'Sheet metal work',
        'Assembly services',
        'Surface finishing'
      ],
      image: '/images/facility2.jpg'
    },
    {
      id: 3,
      icon: <Wrench className="w-12 h-12" />,
      title: 'Tool Manufacturing',
      description: 'Custom tool design and manufacturing for specific industrial needs',
      features: [
        'Custom tool design',
        'Precision grinding',
        'Heat treatment',
        'Quality inspection',
        'Tool reconditioning'
      ],
      image: '/images/facility3.jpg'
    },
    {
      id: 4,
      icon: <Hammer className="w-12 h-12" />,
      title: 'Heavy Engineering',
      description: 'Large-scale engineering projects and heavy machinery components',
      features: [
        'Heavy component machining',
        'Assembly of large systems',
        'Structural fabrication',
        'On-site installation',
        'Maintenance services'
      ],
      image: '/images/facility4.jpg'
    },
    {
      id: 5,
      icon: <Zap className="w-12 h-12" />,
      title: 'Rapid Prototyping',
      description: 'Fast prototyping services for product development and testing',
      features: [
        '3D printing',
        'CNC prototyping',
        'Design validation',
        'Material testing',
        'Iteration support'
      ],
      image: '/images/facility5.jpg'
    },
    {
      id: 6,
      icon: <Shield className="w-12 h-12" />,
      title: 'Quality Inspection',
      description: 'Comprehensive quality control and inspection services',
      features: [
        'CMM inspection',
        'Surface analysis',
        'Material testing',
        'Dimensional verification',
        'Certification services'
      ],
      image: '/images/facility6.jpg'
    }
  ]

  const processSteps = [
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">1</div>,
      title: 'Order Confirmation',
      description: 'Finalizing specifications and project requirements'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">2</div>,
      title: 'Technical Data Collection',
      description: 'Receiving CAD models, drawings, and design files'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">3</div>,
      title: 'Tool Engineering',
      description: 'CAD modeling, design analysis, and simulation'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">4</div>,
      title: 'Material Planning',
      description: 'Creating detailed BOM and assembly specifications'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">5</div>,
      title: 'Resource Sourcing',
      description: 'Procuring materials according to specifications'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">6</div>,
      title: 'Primary Machining',
      description: 'Conventional machining for roughing and sizing'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">7</div>,
      title: 'Precision Manufacturing',
      description: 'CAM programming and VMC precision operations'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">8</div>,
      title: 'Assembly Integration',
      description: 'Pattern mounting and core box system assembly'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">9</div>,
      title: 'Quality Assurance',
      description: 'CMM inspection and functional testing'
    },
    {
      icon: <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-red-600 font-bold text-sm">10</div>,
      title: 'Final Delivery',
      description: 'Packaging and dispatch to client'
    }
  ]

  return (
    <div className="pt-0 min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-28 md:pb-28 px-4 relative bg-gradient-to-br from-modern-dark to-modern-dark/80 -mt-20">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-70 z-0" style={{ backgroundImage: 'url("/images/serviceback.jpg")' }}></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center relative z-20"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-gray-900 bg-clip-text text-transparent">
              Our <span className="text-blue-600">Services</span>
            </h1>
            <p className="text-lg md:text-xl text-black max-w-3xl mx-auto">
              Comprehensive manufacturing solutions with cutting-edge technology 
              and uncompromising quality standards.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Light Grey Wavy Divider */}
      <div className="relative w-full h-24 -mt-8">
        <svg className="w-full h-full" viewBox="0 0 1200 96" preserveAspectRatio="none">
          <path d="M0,24 C150,12 300,12 450,24 C600,36 750,36 900,24 C1050,12 1200,12 1200,24 L1200,72 C1050,84 900,84 750,72 C600,60 450,60 300,72 C150,84 0,84 0,72 Z" fill="rgba(156, 163, 175, 0.7)" />
          <path d="M0,30 C150,18 300,18 450,30 C600,42 750,42 900,30 C1050,18 1200,18 1200,30 L1200,66 C1050,78 900,78 750,66 C600,54 450,54 300,66 C150,78 0,78 0,66 Z" fill="rgba(107, 114, 128, 0.8)" />
          <path d="M0,36 C150,24 300,24 450,36 C600,48 750,48 900,36 C1050,24 1200,24 1200,36 L1200,60 C1050,72 900,72 750,60 C600,48 450,48 300,60 C150,72 0,72 0,60 Z" fill="rgba(75, 85, 99, 0.9)" />
        </svg>
      </div>

      {/* Main Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                index={index}
                isActive={activeService === service.id}
                onClick={() => setActiveService(activeService === service.id ? null : service.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-modern-dark/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-black">
              Our <span className="text-blue-600">Process</span>
            </h2>
            <div className="w-24 h-1 bg-modern-blue mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 lg:gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center relative"
              >
                <div className="relative mb-4">
                  <div className="w-12 h-12 lg:w-16 lg:h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto text-white shadow-lg">
                    {step.icon}
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className={`hidden md:block absolute top-6 lg:top-8 bg-blue-300/50 h-0.5 transform ${
                      index % 5 === 4 ? 'w-0' : 'left-full w-full'
                    }`}></div>
                  )}
                  {index < 5 && (
                    <div className="hidden md:hidden lg:block absolute top-8 left-1/2 w-0.5 h-8 bg-blue-300/50 transform -translate-x-1/2 translate-y-full"></div>
                  )}
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 lg:p-4 shadow-md border border-blue-200/30">
                  <h3 className="text-sm lg:text-base font-bold text-black mb-1 lg:mb-2">{step.title}</h3>
                  <p className="text-xs lg:text-sm text-gray-700 leading-tight">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-modern-dark/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              Ready to Get <span className="text-red-600">Started</span>?
            </h2>
            <p className="text-black mb-8 text-lg">
              Contact us today to discuss your manufacturing requirements and 
              discover how we can help bring your projects to life.
            </p>
            <button className="btn-primary">
              Get a Quote
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

const ServiceCard = ({ service, index, isActive, onClick }: { 
  service: any; 
  index: number; 
  isActive: boolean;
  onClick: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative h-96 cursor-pointer"
      onClick={onClick}
    >
      <div className={`absolute inset-0 w-full h-full transition-all duration-700 transform-gpu preserve-3d ${
        isActive ? 'rotate-y-180' : ''
      }`}>
        {/* Front */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-gradient-to-br from-modern-dark to-modern-dark/80 rounded-xl p-6 border border-modern-blue/20 card-hover">
          <div className="text-modern-accent mb-4">{service.icon}</div>
          <h3 className="text-xl font-bold mb-3 text-black">{service.title}</h3>
          <p className="text-black text-sm mb-4">{service.description}</p>
          <div className="absolute bottom-6 left-6 right-6">
            <div className="text-modern-accent text-sm font-medium">
              Click to learn more →
            </div>
          </div>
        </div>
        
        {/* Back */}
        <div className="absolute inset-0 w-full h-full rotate-y-180 backface-hidden bg-gradient-to-br from-modern-blue to-modern-accent rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4 text-white">{service.title}</h3>
          <ul className="space-y-2 mb-4">
            {service.features.map((feature: string, i: number) => (
              <li key={i} className="text-white/90 text-sm flex items-start">
                <span className="text-white mr-2">•</span>
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-auto">
            <img 
              src={service.image} 
              alt={service.title} 
              className="w-full h-32 object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ServicesPage