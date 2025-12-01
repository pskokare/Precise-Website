import React from 'react'

const solutions = [
  {
    id: 'comprehensive-solution',
    title: 'Comprehensive Solution',
    icon: '🎯',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80',
    description: 'End-to-end manufacturing solutions from concept to delivery, ensuring seamless integration across all stages of production.',
    details: [
      'Complete project management',
      'Design to delivery services',
      'Integrated quality control',
      'Cost optimization strategies',
      'Timely project execution',
      'Post-delivery support'
    ],
    benefits: 'Single-point contact for all your tooling needs, reducing coordination overhead and ensuring consistent quality throughout the project lifecycle.'
  },
  {
    id: 'engineering',
    title: 'Engineering',
    icon: '📐',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80',
    description: 'Advanced engineering services leveraging state-of-the-art CAD/CAM technology and experienced engineering team.',
    details: [
      'CAD/CAM design services',
      'Reverse engineering',
      'Design optimization',
      'Finite element analysis (FEA)',
      'Design for manufacturability (DFM)',
      'Technical documentation'
    ],
    benefits: 'Our engineering team ensures optimal design solutions that balance performance, manufacturability, and cost-effectiveness.'
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    icon: '⚙️',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80',
    description: 'Precision manufacturing with advanced machinery and skilled workforce to deliver high-quality products consistently.',
    details: [
      'CNC machining',
      'Precision grinding',
      'EDM (Electrical Discharge Machining)',
      'Heat treatment',
      'Surface finishing',
      'Assembly services'
    ],
    benefits: 'State-of-the-art manufacturing facility equipped with modern machinery ensures precision and repeatability in every product.'
  },
  {
    id: 'quality-testing',
    title: 'Quality & Testing',
    icon: '✓',
        image: '/images/qualitytesting.webp',
    fallback: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=600&q=80',
    description: 'Rigorous quality control and testing procedures to ensure every product meets or exceeds industry standards.',
    details: [
      'ISO 9001:2015 certified processes',
      'Dimensional inspection',
      'Material testing',
      'First article inspection (FAI)',
      'In-process quality checks',
      'Final inspection and certification'
    ],
    benefits: 'Comprehensive quality assurance program ensures zero-defect delivery and complete customer satisfaction.'
  },
  {
    id: 'technical-support',
    title: 'Technical Support & After-Sales',
    icon: '🛠️',
    image: '/images/support.jpg',
    fallback: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80',
    description: 'Dedicated technical support and after-sales service to ensure optimal performance and longevity of our products.',
    details: [
      '24/7 technical assistance',
      'On-site support',
      'Maintenance services',
      'Spare parts supply',
      'Training and documentation',
      'Performance optimization'
    ],
    benefits: 'Our commitment extends beyond delivery with comprehensive support services to maximize your investment value.'
  }
]

export default function OurSolutions() {
  return (
    <div className="py-10 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h5 className="section-title-sm">
          <span className="text-red-600">Our </span>
          <span className="text-black">Solutions</span>
        </h5>
        <p className="text-lg text-slate-700 dark:text-slate-300 mt-3 mb-8 max-w-3xl">
          Precise Tools delivers comprehensive manufacturing solutions backed by decades of experience, 
          cutting-edge technology, and unwavering commitment to quality and customer satisfaction.
        </p>

        <div className="space-y-8">
          {solutions.map((solution) => (
            <div 
              key={solution.id}
              id={solution.id}
              className="scroll-mt-24 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700"
            >
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-1 relative overflow-hidden">
                  <img 
                    src={solution.image} 
                    alt={solution.title}
                    className="w-full h-full object-cover min-h-[300px] md:min-h-full border border-slate-200 dark:border-slate-700 rounded-xl bg-white"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/50 to-transparent flex flex-col justify-end p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl shadow-lg">
                        {solution.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-white hover-underline">{solution.title}</h3>
                    </div>
                    <p className="text-white/90 leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-2 grid md:grid-cols-2 gap-5 p-6 md:p-8">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-md">
                    <h4 className="font-semibold text-black dark:text-black mb-4 flex items-center gap-2">
                      <span className="text-green-500">●</span>
                      Services Offered
                    </h4>
                    <ul className="space-y-2">
                      {solution.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="text-brand-light mt-0.5">▸</span>
                          <span className="text-gray-700 dark:text-slate-300">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-gradient-to-br from-brand/5 to-brand-light/5 dark:from-brand/10 dark:to-brand-light/10 rounded-xl p-5 border-2 border-brand/20">
                    <h4 className="font-semibold text-black dark:text-black mb-4 flex items-center gap-2">
                      <span className="text-yellow-400">★</span>
                      Key Benefits
                    </h4>
                    <p className="text-gray-700 dark:text-slate-300 leading-relaxed">
                      {solution.benefits}
                    </p>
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
