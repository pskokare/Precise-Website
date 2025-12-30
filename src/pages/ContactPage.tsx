import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, X, ChevronDown, ChevronUp } from 'lucide-react'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false)
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitted(true)
    setIsSubmitting(false)
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: ''
    })
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const faqData = [
    {
      question: "What types of metal components do you manufacture?",
      answer: "We manufacture a wide range of metal components including precision machined parts, tooling components, die casting parts, sheet metal fabrications, and custom metal assemblies for various industrial applications."
    },
    {
      question: "What materials do you work with?",
      answer: "We work with various metals including steel (carbon steel, stainless steel), aluminum alloys, brass, copper, titanium, and specialized alloys based on customer requirements and industry specifications."
    },
    {
      question: "What is your typical lead time for orders?",
      answer: "Lead times vary based on complexity and quantity. Standard orders typically take 2-4 weeks, while complex custom components may require 6-8 weeks. We always provide accurate delivery timelines with our quotations."
    },
    {
      question: "Do you provide CAD design and engineering services?",
      answer: "Yes, we offer complete CAD design services, reverse engineering, and technical consultation. Our engineering team can assist with design optimization for manufacturability and cost efficiency."
    },
    {
      question: "What quality certifications do you have?",
      answer: "We are ISO 9001:2015 certified and follow strict quality control protocols including CMM inspection, material testing, and process validation to ensure the highest quality standards."
    },
    {
      question: "What is your minimum order quantity (MOQ)?",
      answer: "MOQ varies based on product complexity and material. We can accommodate prototype quantities as low as 1-10 pieces for development, and scale up to mass production volumes."
    },
    {
      question: "Do you offer prototype manufacturing services?",
      answer: "Yes, we specialize in rapid prototyping and low-volume production runs. Our prototyping services help validate designs before committing to full-scale production."
    },
    {
      question: "What industries do you serve?",
      answer: "We serve multiple industries including automotive, aerospace, defense, heavy machinery, electrical equipment, consumer goods, and general manufacturing sectors."
    },
    {
      question: "How do you ensure precision and accuracy?",
      answer: "We use advanced CNC machinery, coordinate measuring machines (CMM), and strict process controls. Our tolerance capabilities go up to ±0.005mm for precision components."
    },
    {
      question: "Do you provide after-sales support and warranty?",
      answer: "Yes, we provide comprehensive after-sales support, technical assistance, and warranty on our products. Our team is available for any post-delivery queries or issues."
    }
  ]

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      details: ['+91 98765 43210', '+91 87654 32109'],
      color: 'text-blue-600'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      details: ['info@precisetools.com', 'sales@precisetools.com'],
      color: 'text-blue-600'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Address',
      details: [
        'Industrial Area, Phase 2',
        'Mumbai - 400001, Maharashtra',
        'India'
      ],
      color: 'text-blue-600'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Business Hours',
      details: [
        'Mon - Fri: 9:00 AM - 6:00 PM',
        'Sat: 9:00 AM - 2:00 PM',
        'Sun: Closed'
      ],
      color: 'text-blue-600'
    }
  ]

  return (
    <div className="pt-0 min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-28 md:pb-28 px-4 relative -mt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/images/contactback.jpg" 
            alt="Contact Background" 
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-blue-800/30 to-blue-900/40"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600/10 to-blue-400/10 rounded-full mb-6">
              <Mail className="w-5 h-5 text-white-600" />
              <span className="text-white-600 font-semibold text-sm">Get In Touch</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-gray-900 bg-clip-text text-transparent">
              Contact <span className="text-blue-600">Us</span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-gray-900 max-w-3xl mx-auto">
              Get in touch with our team to discuss your manufacturing requirements 
              and discover how we can help bring your projects to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blue Wavy Divider */}
      <div className="relative w-full h-24 -mt-8">
        <svg className="w-full h-full" viewBox="0 0 1200 96" preserveAspectRatio="none">
          <path d="M0,24 C150,12 300,12 450,24 C600,36 750,36 900,24 C1050,12 1200,12 1200,24 L1200,72 C1050,84 900,84 750,72 C600,60 450,60 300,72 C150,84 0,84 0,72 Z" fill="rgba(59, 130, 246, 0.7)" />
          <path d="M0,30 C150,18 300,18 450,30 C600,42 750,42 900,30 C1050,18 1200,18 1200,30 L1200,66 C1050,78 900,78 750,66 C600,54 450,54 300,66 C150,78 0,78 0,66 Z" fill="rgba(37, 99, 235, 0.8)" />
          <path d="M0,36 C150,24 300,24 450,36 C600,48 750,48 900,36 C1050,24 1200,24 1200,36 L1200,60 C1050,72 900,72 750,60 C600,48 450,48 300,60 C150,72 0,72 0,60 Z" fill="rgba(29, 78, 216, 0.9)" />
        </svg>
      </div>

      {/* Contact Info Cards */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200"
              >
                <div className={`${info.color} mb-4 flex justify-center`}>
                  {info.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{info.title}</h3>
                <div className="space-y-1">
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-gray-700 text-sm font-medium">{detail}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6">
                Send us a <span className="text-blue-600">Message</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mb-6 rounded-full"></div>

              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-600/20 border border-green-600 rounded-lg p-4 mb-6 flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <p className="text-green-600">Thank you! Your message has been sent successfully.</p>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="">Select a subject</option>
                    <option value="quote">Request for Quote</option>
                    <option value="product">Product Inquiry</option>
                    <option value="service">Service Information</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="support">Technical Support</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Map Placeholder */}
              <div className="bg-white rounded-xl overflow-hidden h-96 shadow-lg border border-gray-200">
                <div className="w-full h-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Our Location</h3>
                    <p className="text-gray-700">Industrial Area, Phase 2</p>
                    <p className="text-gray-700">Mumbai - 400001, Maharashtra</p>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Need Quick Assistance?
                </h3>
                <p className="text-white/90 mb-6">
                  Our sales team is ready to help you find the perfect solution 
                  for your manufacturing needs.
                </p>
                <div className="space-y-3">
                  <a href="tel:+919876543210" className="flex items-center gap-3 text-white hover:text-white/80 transition-colors">
                    <Phone className="w-5 h-5" />
                    <span>+91 98765 43210</span>
                  </a>
                  <a href="mailto:info@precisetools.com" className="flex items-center gap-3 text-white hover:text-white/80 transition-colors">
                    <Mail className="w-5 h-5" />
                    <span>info@precisetools.com</span>
                  </a>
                </div>
              </div>

              {/* FAQ Link */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Frequently Asked Questions
                </h3>
                <p className="text-gray-700 mb-4">
                  Find answers to common questions about our products and services.
                </p>
                <button 
                  onClick={() => setIsFaqModalOpen(true)}
                  className="text-blue-600 hover:text-blue-700 transition-colors font-medium"
                >
                  View FAQ →
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Modal */}
      {isFaqModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-400 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Frequently Asked Questions</h2>
                  <p className="text-white/90">
                    Find answers to common questions about our metal manufacturing services
                  </p>
                </div>
                <button
                  onClick={() => setIsFaqModalOpen(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="space-y-4">
                {faqData.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="border border-gray-200 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 pr-4">
                        {faq.question}
                      </h3>
                      <div className="flex-shrink-0">
                        {expandedFaq === index ? (
                          <ChevronUp className="w-5 h-5 text-blue-600" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                    </button>
                    {expandedFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-4"
                      >
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <p className="text-gray-600">
                    Still have questions? We're here to help!
                  </p>
                  <div className="flex gap-3">
                    <a
                      href="tel:+919876543210"
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      Call Us
                    </a>
                    <a
                      href="mailto:info@precisetools.com"
                      className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      Email Us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default ContactPage