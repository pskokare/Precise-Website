import { useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Search, Filter, Eye, ShoppingCart, Award, Star, CheckCircle, Download, TrendingUp, Shield, Clock, Zap, Sparkles, Box, Package } from 'lucide-react'

const ProductsPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'

  const certifications = [
    { 
      name: 'ISO 9001:2015', 
      image: '/images/certificate1.png',
      description: 'Quality Management System Certification'
    },
    { 
      name: 'Quality Management', 
      image: '/images/certificate2.jpg',
      description: 'Industry Quality Standards Compliance'
    },
    { 
      name: 'Safety Compliance', 
      image: '/images/certificate3.png',
      description: 'OSHA & Safety Regulations Certified'
    },
    { 
      name: 'Industry Standard', 
      image: '/images/certificate4.png',
      description: 'Precision Tooling Standards Certified'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Products', icon: '📦', count: 8 },
    { id: 'cutting', name: 'Cutting Tools', icon: '✂️', count: 3 },
    { id: 'machining', name: 'Machining Tools', icon: '⚙️', count: 4 },
    { id: 'measuring', name: 'Measuring Instruments', icon: '📏', count: 2 },
    { id: 'fabrication', name: 'Fabrication Equipment', icon: '🔧', count: 3 }
  ]

  const products = [
    {
      id: 1,
      name: 'Precision CNC Cutting Tool',
      category: 'cutting',
      image: '/images/productgallary1.png',
      description: 'High-precision CNC cutting tools for industrial applications with superior accuracy and durability',
      features: ['Carbide tipped', 'Long life', 'Precision ground', '±0.001mm tolerance'],
      specifications: ['Material: Tungsten Carbide', 'Coating: TiAlN', 'Diameter: 3-25mm', 'Flutes: 2-6'],
      rating: 4.8,
      reviews: 124,
      tags: ['Bestseller', 'New', 'Customizable']
    },
    {
      id: 2,
      name: 'Industrial Drill Set',
      category: 'machining',
      image: '/images/productgallary2.jpg',
      description: 'Professional HSS drill bits for heavy-duty operations in various materials',
      features: ['HSS construction', 'Multiple sizes', 'Heat resistant', '135° point angle'],
      specifications: ['Set: 13 pieces', 'Size: 1-13mm', 'Material: High-Speed Steel', 'Coating: Black Oxide'],
      rating: 4.6,
      reviews: 89,
      tags: ['Complete Set', 'Heavy Duty']
    },
    {
      id: 3,
      name: 'Digital Caliper',
      category: 'measuring',
      image: '/images/productgallary3.png',
      description: 'High-precision digital measuring instrument with advanced features',
      features: ['LCD display', '0.001mm accuracy', 'Data output', 'IP54 protection'],
      specifications: ['Range: 0-150mm', 'Resolution: 0.01mm', 'Battery: SR44', 'Interface: USB'],
      rating: 4.9,
      reviews: 215,
      tags: ['Digital', 'High Accuracy', 'Export Quality']
    },
    {
      id: 4,
      name: 'Metal Shear Machine',
      category: 'fabrication',
      image: '/images/productgallary4.jpg',
      description: 'Heavy-duty hydraulic metal cutting and fabrication equipment',
      features: ['Hydraulic operation', 'Variable speed', 'Safety features', 'Automatic blade gap'],
      specifications: ['Capacity: 6mm', 'Throat: 400mm', 'Motor: 3HP', 'Weight: 850kg'],
      rating: 4.7,
      reviews: 67,
      tags: ['Industrial', 'Heavy Duty']
    },
    {
      id: 5,
      name: 'End Mill Set',
      category: 'machining',
      image: '/images/productgallary5.jpg',
      description: 'Professional end mill collection for CNC machining applications',
      features: ['Titanium coating', 'Various angles', 'High speed steel', 'Center cutting'],
      specifications: ['Set: 10 pieces', 'Shank: 6mm', 'Material: HSS-TiN', 'Coating: Titanium Nitride'],
      rating: 4.5,
      reviews: 92,
      tags: ['CNC', 'Professional Grade']
    },
    {
      id: 6,
      name: 'Laser Level',
      category: 'measuring',
      image: '/images/productgallary6.jpg',
      description: 'Professional laser measuring and leveling tool with self-leveling technology',
      features: ['Self-leveling', 'Multiple lines', 'High accuracy', 'Pulse mode'],
      specifications: ['Accuracy: ±1.5mm/10m', 'Range: 30m', 'Battery: Li-ion', 'Class: II laser'],
      rating: 4.8,
      reviews: 178,
      tags: ['Laser', 'Professional', 'Construction Grade']
    },
    {
      id: 7,
      name: 'Press Brake Tool',
      category: 'fabrication',
      image: '/images/productgallary7.jpg',
      description: 'Precision press brake tooling for sheet metal forming operations',
      features: ['Custom sizes', 'Hardened steel', 'Precision ground', 'Quick change'],
      specifications: ['Material: 42CrMo', 'Hardness: 52-56 HRC', 'Length: 100-6000mm', 'Angle: 30-90°'],
      rating: 4.9,
      reviews: 56,
      tags: ['Custom', 'Precision']
    },
    {
      id: 8,
      name: 'Tap Set',
      category: 'machining',
      image: '/images/productgallary8.jpg',
      description: 'Complete tap and die set for precision thread cutting operations',
      features: ['Metric & imperial', 'Tapered taps', 'Durable case', 'HSS construction'],
      specifications: ['Set: 60 pieces', 'Size: M3-M12', 'Material: High-Speed Steel', 'Type: Spiral point'],
      rating: 4.4,
      reviews: 143,
      tags: ['Complete Set', 'Metric & Imperial']
    }
  ]

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.features.some(feature => 
                           feature.toLowerCase().includes(searchTerm.toLowerCase())
                         )
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="pt-0 min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-28 md:pb-28 lg:pt-40 lg:pb-32 px-4 overflow-hidden -mt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/images/productback.jpg" 
            alt="Products Background" 
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-blue-800/30 to-blue-900/40"></div>
        </div>
        
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full text-white text-sm font-semibold mb-6">
              <Zap className="w-4 h-4" />
              Premium Industrial Tools
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-blue-400">
              Precision <span className="text-blue-400">Tools</span> & Equipment
            </h1>
            <p className="text-lg md:text-xl text-white-600 max-w-3xl mx-auto mb-8">
              Discover our extensive range of high-quality industrial tools, precision instruments, 
              and manufacturing equipment for every application.
            </p>
            
            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-2xl mx-auto"
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products by name, feature, or specification..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-2xl shadow-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:shadow-xl transition-all duration-300"
                />
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-xl font-semibold hover:shadow-lg transition-shadow">
                  Search
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Browse by Category</h2>
              <p className="text-gray-600">Filter products by category to find exactly what you need</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 rounded-lg ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                Grid View
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 rounded-lg ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                List View
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map(category => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-3 px-5 py-3 rounded-xl transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                <span className="font-semibold">{category.name}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  selectedCategory === category.id ? 'bg-white/20' : 'bg-gray-100'
                }`}>
                  {category.count}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Product Count */}
          <div className="flex items-center justify-between mb-8">
            <div className="text-gray-600">
              Showing <span className="font-bold text-gray-900">{filteredProducts.length}</span> of {products.length} products
            </div>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600">
                <Download className="w-4 h-4" />
                Download Catalog
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800">
                <Filter className="w-4 h-4" />
                Advanced Filters
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid/List */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
              >
                {filteredProducts.map((product, index) => (
                  <ProductCardGrid key={product.id} product={product} index={index} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {filteredProducts.map((product, index) => (
                  <ProductCardList key={product.id} product={product} index={index} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">No products found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
              <button 
                onClick={() => { setSearchTerm(''); setSelectedCategory('all') }}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600/10 to-blue-400/10 rounded-full mb-4">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-blue-600 font-semibold">Quality Certified</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-gray-900">
              Certified <span className="text-blue-600">Excellence</span>
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Our commitment to quality is backed by international certifications and standards
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
                onClick={() => window.open(cert.image, '_blank')}
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 cursor-pointer h-full">
                  <div className="relative h-40 mb-6 overflow-hidden rounded-xl">
                    <img 
                      src={cert.image} 
                      alt={cert.name}
                      className="w-full h-full object-contain bg-white p-2"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallback = document.createElement('div');
                        fallback.className = 'absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center';
                        fallback.innerHTML = '<svg class="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
                        e.currentTarget.parentNode?.appendChild(fallback);
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="bg-white text-gray-900 px-4 py-2 rounded-full font-semibold transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        View Full Certificate
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{cert.name}</h3>
                  <p className="text-gray-600 text-sm">{cert.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}

const ProductCardGrid = ({ product, index }: { product: any; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex gap-2">
        {product.tags?.map((tag: string, i: number) => (
          <span 
            key={i}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              tag === 'Bestseller' ? 'bg-yellow-500 text-white' :
              tag === 'New' ? 'bg-green-500 text-white' :
              'bg-gray-900 text-white'
            }`}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} 
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">({product.reviews} reviews)</span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-1 mb-4">
          {product.features.slice(0, 3).map((feature: string, i: number) => (
            <span 
              key={i}
              className="text-xs bg-gradient-to-r from-blue-50 to-blue-50 text-gray-700 px-3 py-1.5 rounded-lg border border-blue-100"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Price & Actions */}
        <div className="flex items-center justify-between">
          <div className="font-bold text-xl text-gray-900">{product.price}</div>
        </div>
      </div>
    </motion.div>
  )
}

const ProductCardList = ({ product, index }: { product: any; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
    >
      <div className="flex flex-col md:flex-row gap-6">
        {/* Image */}
        <div className="md:w-48 h-48 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
          />
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                {product.tags?.map((tag: string, i: number) => (
                  <span 
                    key={i}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      tag === 'Bestseller' ? 'bg-yellow-500 text-white' :
                      tag === 'New' ? 'bg-green-500 text-white' :
                      'bg-gray-900 text-white'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
              
              <div className="flex items-center gap-4 mb-3">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({product.reviews})</span>
                </div>
                <span className="text-sm text-gray-500">•</span>
                <span className="text-sm font-semibold text-gray-900">{product.price}</span>
              </div>

              <p className="text-gray-600 mb-4">{product.description}</p>
            </div>

            <div className="md:w-48 flex flex-col gap-3">
              <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow">
                Request Quote
              </button>
              <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                View Details
              </button>
            </div>
          </div>

          {/* Specifications */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex flex-wrap gap-4">
              {product.specifications?.slice(0, 3).map((spec: string, i: number) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  {spec}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const ProductModal = ({ product, onClose }: { product: any; onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Modal content would go here */}
      </motion.div>
    </motion.div>
  )
}

export default ProductsPage