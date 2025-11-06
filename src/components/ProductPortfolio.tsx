import React from 'react'

const products = [
  {
    id: 'foundry-tooling',
    title: 'Foundry Tooling',
    icon: '🏭',
    image: '/images/metalcasting.jpg',
    fallback: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80',
    description: 'High-precision foundry patterns and tooling solutions for metal casting industries.',
    features: [
      'Pattern making with CAD/CAM technology',
      'Core boxes and match plates',
      'Wooden and metal patterns',
      'Precision dimensional accuracy',
      'Quick turnaround time'
    ]
  },
  {
    id: 'dies-making',
    title: 'Dies Making',
    icon: '⚙️',
    image: '/images/diesmaking.jpg',
    fallback: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=600&q=80',
    description: 'Custom die design and manufacturing for various industrial applications.',
    features: [
      'Progressive dies',
      'Compound dies',
      'Transfer dies',
      'Fine blanking dies',
      'High-speed stamping dies'
    ]
  },
  {
    id: 'jigs-fixtures',
    title: 'Jigs & Fixtures Manufacturing',
    icon: '🔧',
    image: '/images/jigs.jpg',
    fallback: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80',
    description: 'Precision jigs and fixtures for assembly, welding, and machining operations.',
    features: [
      'Assembly fixtures',
      'Welding jigs',
      'Inspection fixtures',
      'Machining fixtures',
      'Custom tooling solutions'
    ]
  },
  {
    id: 'prototyping',
    title: 'Prototyping',
    icon: '🎯',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80',
    description: 'Rapid prototyping services to validate designs before full-scale production.',
    features: [
      '3D CAD modeling',
      'Rapid prototype development',
      'Design validation',
      'Functional testing',
      'Cost-effective iterations'
    ]
  },
  {
    id: 'rubber-moulds',
    title: 'Rubber Moulds Manufacturing',
    icon: '🔲',
     image: '/images/rubber.jpg',
    fallback: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80',
    description: 'Specialized rubber mould design and manufacturing for various industries.',
    features: [
      'Compression moulds',
      'Injection moulds',
      'Transfer moulds',
      'Custom rubber products',
      'High-quality surface finish'
    ]
  }
]

export default function ProductPortfolio() {
  return (
    <div className="py-24 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="section-title" id="product-portfolio">Product Portfolio</h2>
        <p className="text-lg text-gray-600 dark:text-slate-300 mt-4 mb-16 max-w-3xl">
          Precise Tools offers a comprehensive range of manufacturing solutions tailored to meet diverse industry needs. 
          Our product portfolio showcases our expertise in delivering high-quality tooling and manufacturing services.
        </p>

        <div className="space-y-16">
          {products.map((product, idx) => (
            <div 
              key={product.id} 
              id={product.id}
              className={`scroll-mt-24 grid md:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className={`${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="text-5xl">{product.icon}</span>
                  <h3 className="text-3xl font-bold text-brand">{product.title}</h3>
                </div>
                <p className="text-lg text-gray-600 dark:text-slate-300 mb-6 leading-relaxed">
                  {product.description}
                </p>
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg">
                  <h4 className="font-semibold text-brand mb-4 text-lg">Key Features:</h4>
                  <ul className="space-y-2">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-brand-light mt-1">✓</span>
                        <span className="text-gray-700 dark:text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className={`${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-br from-brand/20 to-brand-light/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                  <div className="relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-xl">
                    <img 
                      src={product.image} 
                      onError={(e)=>{ const anyProd: any = product; if(anyProd && anyProd.fallback) e.currentTarget.src = anyProd.fallback }}
                      alt={product.title}
                      className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <span className="text-white font-bold text-xl">{product.title}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
