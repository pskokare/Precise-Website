import React from 'react'

const products = [
  {
    id: 'our-facilities',
    title: 'Our Facilities',
    icon: '🏭',
    images: [
      '/images/facility1.jpg',
      '/images/facility2.jpg',
      '/images/facility3.jpg',
      '/images/facility4.jpg',
      '/images/facility5.jpg',
      '/images/facility7.jpg'
    ],
    fallback: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80',
    description: 'Precise Tools offers a comprehensive range of manufacturing solutions tailored to meet diverse industry needs. Our product portfolio showcases our expertise in delivering high-quality tooling and manufacturing services.',
    sections: [
      {
        title: 'Design Center',
        features: [
          'Area 200 Sq Ft Design center',
          'Seating Capacity = 5',
          'Online Data Backup',
          'Secured Network'
        ]
      },
      {
        title: 'Tool Room',
        features: [
          'Area 6000 Sq Ft Tool room',
          'VMC 1200X650X650 = 01',
          'VMC 1300X650X600 = 01',
          'VMC 650X450X400 = 01',
          'VMC 1200X650X600 = 01',
          '5 TON CAPACITY OVERHEAD CRANE',
          'Other conventional setup'
        ]
      }
    ],
    contact: 'precisetoolsdevp@gmail.com'
  },
  {
    id: 'design and mfg capability',
    title: 'Design & MFG Capability',
    icon: '⚙️',
    description: 'Advanced CAD/CAM technology and skilled workforce for precision manufacturing.',
    software: {
      delcam: {
        title: 'Delcam™',
        items: [
          'DELCAM 12.0 & 13',
          'POWESHAPE & POWERMILL'
        ]
      },
      proE: 'PTC Pro/ENGINEER Wildfire 2.0'
    },
    skillSet: [
      { skill: 'Cad modeling', resources: 3 },
      { skill: 'CNC Machining', resources: 12 },
      { skill: 'CAM', resources: 2 },
      { skill: 'Quality', resources: 2 },
      { skill: 'Assembly', resources: 5 },
      { skill: 'Store & Purchase', resources: 1 },
      { skill: 'Project Management And Supervision', resources: 2 }
    ],
  },
  {
    id: 'product design',
    title: 'Product Design',
    icon: '🔧',
    description: 'Comprehensive product design services with advanced CAD capabilities for various manufacturing applications.',
    capabilities: [
      '3D CAD modeling',
      '2D CAD drafting',
      'Pattern, Core box design and manufacturing for Grey iron, S.G.Iron Casting',
      'Die/Mould Design and Manufacturing for AL Casting',
      'Reverse Engineering',
      '3D Modeling for components & tool design & manufacturing also jigs & fixtures'
    ]
  },
  {
    id: 'conventional measuring instrument',
    title: 'Conventional Measuring Instruments',
    icon: '🎯',
    description: 'Precision measurement instruments for accurate quality control and dimensional verification.',
    instruments: [
      { srNo: 1, particular: 'Surface Plate', make: 'M M T', range: '1.5 x 1.5 Meter' },
      { srNo: 2, particular: 'Vernier Callipers (Digital .dial)', make: 'Mitutoyo', range: '6”,12”' },
      { srNo: 3, particular: 'Digital Height Gauge', make: 'Mitutoyo', range: '2’' },
      { srNo: 4, particular: 'Micrometer', make: 'Mitutoyo', range: '0-25,25-50,' },
      { srNo: 5, particular: 'Bore gauge', make: 'Mitutoyo', range: '16-150' },
      { srNo: 6, particular: 'Dial Gauges and Filler gauges', make: 'Unity', range: 'As per requirement.' }
    ]
  },
  {
    id: 'foundry tool & developement',
    title: 'Foundary Tool & Development',
    icon: '🔲',
    description: 'Complete foundry tool development cycle from design to delivery with precision engineering.',
    developmentCycle: [
      {
        step: 1,
        title: 'Order Finalization',
        description: 'Customer inputs: CAD Data / Drawing / Model in iges, x_t, stp.',
        color: 'from-blue-200 to-blue-100'
      },
      {
        step: 2,
        title: 'Tool Design',
        description: 'CAD data Model splitting & Simulation. Bill of material for details and assembly.',
        color: 'from-green-200 to-green-100'
      },
      {
        step: 3,
        title: 'Material Procurement',
        description: 'Material procurement as per BOM.',
        color: 'from-amber-200 to-amber-100'
      },
      {
        step: 4,
        title: 'Machining Process',
        description: 'Conventional m/c. roughing, sizing. Cam programming & VMC machining',
        color: 'from-orange-200 to-orange-100'
      },
      {
        step: 5,
        title: 'Assembly',
        description: 'Pattern mounting, Core box ejection system, assembly',
        color: 'from-purple-200 to-purple-100'
      },
      {
        step: 6,
        title: 'Quality Inspection',
        description: 'CMM / Functional inspection.',
        color: 'from-indigo-200 to-indigo-100'
      },
      {
        step: 7,
        title: 'Dispatch',
        description: 'Final dispatch of completed tools.',
        color: 'from-teal-200 to-teal-100'
      }
    ]
  }
]

export default function ProductPortfolio() {
  return (
    <div className="py-10 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="space-y-10">
          {products.map((product, idx) => (
            <div 
              key={product.id} 
              id={product.id}
              className={`scroll-mt-20 ${['design and mfg capability', 'product design', 'conventional measuring instrument', 'foundry tool & developement'].includes(product.id) ? '' : 'grid md:grid-cols-2 gap-8 items-center'} ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className={`${['design and mfg capability', 'product design', 'conventional measuring instrument', 'foundry tool & developement'].includes(product.id) ? '' : (idx % 2 === 1 ? 'md:order-2' : '')}`}>
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="text-5xl">{product.icon}</span>
                  <h3 className="text-3xl font-bold metal-text-static-dark hover-underline">
                    {product.id === 'our-facilities' ? (
                      <>
                        <span className="text-red-600">Our </span>
                        <span className="text-black">Facilities</span>
                      </>
                    ) : (
                      product.title
                    )}
                  </h3>
                </div>
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">
                  {product.description}
                </p>
                
                {/* Special layout for Our Facilities */}
                {product.id === 'our-facilities' ? (
                  <div className="space-y-6">
                    {product.sections.map((section, sectionIdx) => (
                      <div key={sectionIdx} className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-lg border border-slate-200 dark:border-slate-700">
                        <h4 className="font-semibold text-slate-900 dark:text-slate-200 mb-4 text-lg border-b border-slate-200 dark:border-slate-600 pb-2">
                          {section.title}
                        </h4>
                        <ul className="space-y-2">
                          {section.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="text-brand-light mt-1">✓</span>
                              <span className="text-slate-800 dark:text-slate-300">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {/* Contact Info */}
                    <div className="bg-gradient-to-r from-brand/10 to-brand-light/10 rounded-xl p-5 border border-brand/20">
                      <p className="text-center text-slate-800 dark:text-slate-300">
                        <strong>Contact us:</strong>{' '}
                        <a href={`mailto:${product.contact}`} className="text-blue ">
                          {product.contact}
                        </a>
                      </p>
                    </div>
                  </div>
                ) : product.id === 'design and mfg capability' ? (
                  /* Full width layout for Design & MFG Capability */
                  <div className="space-y-6">
                    {/* Software Section */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-slate-300 dark:border-slate-600">
                      <h4 className="font-bold text-2xl metal-text-static-dark mb-6 text-center border-b border-slate-200 dark:border-slate-600 pb-3">
                        DESIGN AND MFG CAPABILITY
                      </h4>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Delcam Section */}
                        <div className="space-y-4">
                          <h5 className="font-bold text-lg text-gray-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-600 pb-2">
                            {product.software.delcam.title}
                          </h5>
                          <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4 border border-slate-200 dark:border-slate-600">
                            <h6 className="font-semibold text-slate-700 dark:text-slate-300 mb-3 text-center">Autodesk</h6>
                            <ul className="space-y-2">
                              {product.software.delcam.items.map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-400 p-2 bg-white dark:bg-slate-600 rounded border border-slate-200 dark:border-slate-500">
                                  <span className="w-2 h-2 bg-brand rounded-full flex-shrink-0"></span>
                                  <span className="font-medium">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* PRO-E Section */}
                        <div className="space-y-4">
                          <h5 className="font-bold text-lg text-slate-800 dark:text-slate-300 border-b border-slate-200 dark:border-slate-600 pb-2">
                            Other Software
                          </h5>
                          <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4 border border-slate-200 dark:border-slate-600 h-full flex items-center justify-center">
                            <div className="text-center space-y-2">
                              <span className="inline-block px-3 py-1 rounded-full bg-white dark:bg-slate-600 border border-slate-200 dark:border-slate-500 text-slate-800 dark:text-slate-200 text-sm font-semibold">
                                {product.software.proE}
                              </span>
                              <p className="text-xs text-slate-600 dark:text-slate-300">Legacy compatibility for customer-supplied CAD</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Quick Capability Highlights */}
                      <div className="grid md:grid-cols-4 gap-4">
                        {product.skillSet.slice(0,4).map((s, i) => (
                          <div key={i} className="glass-effect bg-white/70 dark:bg-slate-800/70 rounded-xl p-4 border border-white/30 shadow-soft text-center">
                            <div className="text-sm text-slate-500 mb-1">{s.skill}</div>
                            <div className="text-2xl font-extrabold text-slate-900">{s.resources}</div>
                            <div className="text-xs uppercase tracking-wide text-slate-500 mt-1">Resources</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Skill Set Table */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-slate-300 dark:border-slate-600">
                      <h4 className="font-bold text-xl metal-text-static-dark mb-6 text-center">
                        SKILL SET & RESOURCES
                      </h4>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-full border-collapse">
                          <thead>
                            <tr className="bg-gray-100 dark:bg-slate-700">
                              <th className="text-left py-3 px-4 font-bold text-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-600">Sr.No</th>
                              <th className="text-left py-3 px-4 font-bold text-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-600">Skill Set</th>
                              <th className="text-left py-3 px-4 font-bold text-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-600">Number of Resources</th>
                            </tr>
                          </thead>
                          <tbody>
                            {product.skillSet.map((skill, index) => (
                              <tr
                                key={index}
                                className={`transition-colors hover:bg-gray-50 dark:hover:bg-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-gray-50 dark:bg-slate-700/40'}`}
                              >
                                <td className="py-3 px-4 text-slate-700 dark:text-slate-400 border border-slate-300 dark:border-slate-600 font-medium">{index + 1}</td>
                                <td className="py-3 px-4 text-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-600">{skill.skill}</td>
                                <td className="py-3 px-4 text-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-600 font-bold text-center">{skill.resources}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : product.id === 'product design' ? (
                  /* Special layout for Product Design */
                  <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-slate-300 dark:border-slate-600">
                      <h4 className="font-bold text-2xl metal-text-static-dark mb-6 text-center border-b border-slate-200 dark:border-slate-600 pb-3">
                        PRODUCT DESIGN
                      </h4>
                      
                      <div className="mb-6">
                        <h5 className="font-bold text-xl text-gray-800 dark:text-slate-200 mb-4 text-center border-b border-slate-200 dark:border-slate-600 pb-2">
                          Capabilities:
                        </h5>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                          {product.capabilities.map((capability, index) => (
                            <div 
                              key={index} 
                              className="bg-gradient-to-br from-white to-gray-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-4 border border-slate-200 dark:border-slate-500 shadow-sm hover:shadow-md transition-all duration-300 hover:border-brand/30 group"
                            >
                              <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-brand to-brand-light rounded-full flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform duration-300">
                                  {index + 1}
                                </div>
                                <div>
                                  <p className="text-slate-800 dark:text-slate-300 leading-relaxed font-medium group-hover:text-brand dark:group-hover:text-brand-light transition-colors duration-300">
                                    {capability}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Additional Features */}
                      <div className="bg-gradient-to-r from-brand/5 to-brand-light/5 rounded-lg p-4 border border-brand/20">
                        <div className="text-center">
                          <h6 className="font-semibold text-slate-800 dark:text-slate-300 mb-2">
                            Advanced CAD Solutions
                          </h6>
                          <p className="text-sm text-slate-700 dark:text-slate-400">
                            Comprehensive design services for casting patterns, dies, moulds, and precision tooling
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : product.id === 'conventional measuring instrument' ? (
                  /* Special layout for Conventional Measuring Instruments */
                  <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-slate-300 dark:border-slate-600">
                      <h4 className="font-bold text-2xl metal-text-static-dark mb-6 text-center border-b border-slate-200 dark:border-slate-600 pb-3">
                        CONVENTIONAL MEASURING INSTRUMENTS
                      </h4>
                      
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-full border-collapse">
                          <thead>
                            <tr className="bg-gray-100 dark:bg-slate-700">
                              <th className="text-center py-4 px-4 font-bold text-slate-800 dark:text-slate-300 border-2 border-slate-300 dark:border-slate-600">Sr.No</th>
                              <th className="text-center py-4 px-4 font-bold text-slate-800 dark:text-slate-300 border-2 border-slate-300 dark:border-slate-600">Particular</th>
                              <th className="text-center py-4 px-4 font-bold text-slate-800 dark:text-slate-300 border-2 border-slate-300 dark:border-slate-600">Make</th>
                              <th className="text-center py-4 px-4 font-bold text-slate-800 dark:text-slate-300 border-2 border-slate-300 dark:border-slate-600">Range</th>
                            </tr>
                          </thead>
                          <tbody>
                            {product.instruments.map((instrument, index) => (
                              <tr
                                key={index}
                                className={`transition-colors hover:bg-gray-50 dark:hover:bg-slate-700 ${index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-gray-50 dark:bg-slate-700/40'}`}
                              >
                                <td className="text-center py-3 px-4 text-slate-700 dark:text-slate-400 border-2 border-slate-300 dark:border-slate-600 font-bold">
                                  {instrument.srNo}
                                </td>
                                <td className="py-3 px-4 text-slate-800 dark:text-slate-300 border-2 border-slate-300 dark:border-slate-600 font-medium">
                                  {instrument.particular}
                                </td>
                                <td className="text-center py-3 px-4 text-slate-800 dark:text-slate-300 border-2 border-slate-300 dark:border-slate-600">
                                  {instrument.make}
                                </td>
                                <td className="text-center py-3 px-4 text-slate-800 dark:text-slate-300 border-2 border-slate-300 dark:border-slate-600">
                                  {instrument.range}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Additional Info */}
                      <div className="mt-6 bg-gradient-to-r from-brand/5 to-brand-light/5 rounded-lg p-4 border border-brand/20">
                        <div className="text-center">
                          <h6 className="font-semibold text-slate-800 dark:text-slate-300 mb-2">
                            Precision Measurement Equipment
                          </h6>
                          <p className="text-sm text-slate-700 dark:text-slate-400">
                            High-quality measuring instruments from leading brands for accurate dimensional verification and quality control
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : product.id === 'foundry tool & developement' ? (
                  /* Special layout for Foundry Tool & Development */
                  <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border-2 border-slate-300 dark:border-slate-600">
                      {/* Development Cycle Steps */}
                      <div className="space-y-4">
                        {product.developmentCycle.map((step, index) => (
                          <div key={index} className="relative">
                            {/* Step Number with Light Gradient */}
                            <div className={`flex items-center gap-4 mb-3 p-4 rounded-lg bg-gradient-to-r ${step.color} text-gray-800 shadow-md border border-gray-200`}>
                              <div className="flex-shrink-0 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center font-bold text-lg border-2 border-white">
                                {step.step}
                              </div>
                              <div>
                                <h5 className="font-bold text-lg text-gray-800">{step.title}</h5>
                                <p className="text-slate-800 text-sm mt-1">{step.description}</p>
                              </div>
                            </div>
                            
                            {/* Connector Line (except for last step) */}
                            {index < product.developmentCycle.length - 1 && (
                              <div className="absolute left-5 top-16 w-0.5 h-8 bg-gradient-to-b from-gray-200 to-gray-100 ml-4"></div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Standard layout for other products */
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-lg">
                    <h4 className="font-semibold metal-text mb-4 text-lg">Key Features:</h4>
                    <ul className="space-y-2">
                      {(product as any).features?.map((feature: string, i: number) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-brand-light mt-1">✓</span>
                          <span className="text-slate-800 dark:text-slate-300">{feature}</span>
                        </li>
                      )) || null}
                    </ul>
                  </div>
                )}
              </div>

              {/* Image section - hidden for full-width sections */}
              {!['design and mfg capability', 'product design', 'conventional measuring instrument', 'foundry tool & developement'].includes(product.id) && (
                <div className={`${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className="relative group">
                    <div className="absolute -inset-3 bg-gradient-to-br from-brand/20 to-brand-light/20 rounded-2xl blur-lg group-hover:blur-xl transition-all"></div>
                    
                    {/* Special image gallery for Our Facilities */}
                    {product.id === 'our-facilities' ? (
                      <div className="relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700 p-4">
                        <div className="grid grid-cols-2 gap-3">
                          {product.images.map((img, imgIdx) => (
                            <div key={imgIdx} className="relative group/image aspect-square rounded-lg overflow-hidden">
                              <img 
                                src={img} 
                                onError={(e)=>{ e.currentTarget.src = product.fallback }}
                                alt={`Facility ${imgIdx + 1}`}
                                className="w-full h-full object-cover group-hover/image:scale-110 transition-transform duration-500"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-white font-semibold text-sm">Facility {imgIdx + 1}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-brand/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                          <span className="text-white font-bold text-xl">{product.title}</span>
                        </div>
                      </div>
                    ) : (
                      /* Standard image for other products */
                      <div className="relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700">
                        {(() => {
                          const anyProd: any = product;
                          const imgSrc = anyProd.image || (anyProd.images && anyProd.images[0]) || anyProd.fallback;
                          return (
                            <img
                              src={imgSrc}
                              onError={(e)=>{ if(anyProd && anyProd.fallback) e.currentTarget.src = anyProd.fallback }}
                              alt={product.title}
                              className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-500"
                              loading="lazy"
                            />
                          )
                        })()}
                        <div className="absolute inset-0 bg-gradient-to-t from-brand/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                          <span className="text-white font-bold text-xl">{product.title}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}