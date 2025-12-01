
import React, { useEffect, useState } from 'react';
import { ArrowLeft, Eye, Phone, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const handleBack = () => {
    try { window.close(); } catch (e) { /* ignore */ }
    window.location.hash = '';
  };

  const gallerySections = [
    {
      title: "Shell Mould 2 Wheeler Cylinder Block",
      subtitle: "Precision Engineered Patterns",
      overlayText: "The cylinder block is the basic framework of a car engine. It supports and holds all the other engine components.",
      borderColor: "border-brand/60",
      bgColor: "bg-slate-50",
      hoverColor: "hover:border-brand-light",
      accentColor: "from-brand to-brand-light",
      images: [
        "/images/productgallary1.png",
        "/images/productgallary2.jpg",
        "/images/productgallary3.png",
        "/images/productgallary4.jpg"
      ]
    },
    {
      title: "GDC Dies",
      subtitle: "High Precision Tooling Solutions",
      overlayText: "We are Manufacturer, Supplier, Designer, Exporter of GDC (Gravity Die Casting) Dies, Gravity Die Castings from Pune, Maharashtra, India. We provide the best quality of Gravity Die Casting Dies. This product is made with the help of latest machinery in accordance with set industrial standards. With our latest technological know-how and years of experience, we are the manufacturers of high quality gravity dies.",
      borderColor: "border-brand/60",
      bgColor: "bg-slate-50",
      hoverColor: "hover:border-brand-light",
      accentColor: "from-brand to-brand-light",
      images: [
        "/images/productgallary5.jpg",
        "/images/productgallary6.jpg",
        "/images/productgallary7.jpg",
        "/images/productgallary8.jpg",
        "/images/productgallary9.jpg",
        "/images/productgallary10.jpg"
      ]
    },
    {
      title: "Shell Core-box 24 X 36HPA",
      subtitle: "Advanced Core Shooting Technology",
      overlayText: "The Shell Core-box 24 X 36 HPA is works for large-scale casting operations, typically used to manufacture parts like engine blocks, turbine blades, and automotive components.",
      borderColor: "border-brand/60",
      bgColor: "bg-slate-50",
      hoverColor: "hover:border-brand-light",
      accentColor: "from-brand to-brand-light",
      images: [
        "/images/productgallary11.jpg",
        "/images/productgallary12.jpg"
      ]
    },
    {
      title: "Shell Core-box 24X36 HPA - shooted",
      subtitle: "High Performance Core Shooting",
      overlayText: "The Shell Core-box 24X36 HPA – Shooted refers to a shell molding machine that uses a high-pressure air shooting process to fill the core box with sand or resin-coated material. The “shooted” term indicates that the core has been formed by shooting the material into the core box under high pressure, ensuring dense, precise, and uniform cores for metal casting applications.",
      borderColor: "border-brand/60",
      bgColor: "bg-slate-50",
      hoverColor: "hover:border-brand-light",
      accentColor: "from-brand to-brand-light",
      images: [
        "/images/productgallary13.jpg",
        "/images/productgallary14.jpg",
        "/images/productgallary15.jpg"
      ]
    },
    {
      title: "Shell Core-box 24X24 HPA - shooted",
      subtitle: "Compact Core Shooting Solutions",
      overlayText: "The Shell Core-box 24X24 HPA – Shooted is a shell molding machine that forms cores by shooting resin-coated sand into a 24x24-inch core box using high-pressure air. This process ensures uniform compaction and high accuracy, producing strong and precise cores for use in metal casting applications.",
      borderColor: "border-brand/60",
      bgColor: "bg-slate-50",
      hoverColor: "hover:border-brand-light",
      accentColor: "from-brand to-brand-light",
      images: [
        "/images/productgallary16.jpg",
        "/images/productgallary17.jpg",
        "/images/productgallary18.jpg"
      ]
    },
    {
      title: "STCK MOULD SHELL CORE BOX",
      subtitle: "Specialized Stack Mould Solutions",
      overlayText: "The STCK Mould Shell Core Box is used in the shell molding process to produce sand cores or molds with high precision and smooth surfaces. It shapes resin-coated sand under heat to form durable shells used in metal casting, ensuring accuracy and consistency in the final cast components.",
      borderColor: "border-brand/60",
      bgColor: "bg-slate-50",
      hoverColor: "hover:border-brand-light",
      accentColor: "from-brand to-brand-light",
      images: [
        "/images/productgallary19.jpg",
        "/images/productgallary20.jpg",
        "/images/productgallary21.jpg"
      ]
    },
    {
      title: "ARPHA line, Green-sand Patterns with Gating",
      subtitle: "Advanced Green-sand Pattern Systems",
      overlayText: "The ARPHA Line, Green-sand Patterns with Gating is used in foundries for producing castings using the green-sand molding process. The patterns with gating are designed to shape the mold cavity and control the flow of molten metal, ensuring accurate, efficient, and high-quality castings with optimal metal distribution and minimal defects.",
      borderColor: "border-brand/60",
      bgColor: "bg-slate-50",
      hoverColor: "hover:border-brand-light",
      accentColor: "from-brand to-brand-light",
      images: [
        "/images/productgallary22.jpg",
        "/images/productgallary23.jpg",
        "/images/productgallary24.jpg",
        "/images/productgallary25.jpg"
      ]
    },
    {
      title: "ARPHA line, Green-sand Patterns with Gating",
      subtitle: "Premium Gating System Solutions",
      overlayText: "The ARPHA Line, Green-sand Patterns with Gating is used in the green-sand molding process to create molds for metal casting. The patterns with integrated gating systems control the flow of molten metal within the mold, ensuring precise shape formation, uniform filling, and high-quality castings.",
      borderColor: "border-brand/60",
      bgColor: "bg-slate-50",
      hoverColor: "hover:border-brand-light",
      accentColor: "from-brand to-brand-light",
      images: [
        "/images/productgallary26.jpg",
        "/images/productgallary27.jpg"
      ]
    },
    {
      title: "Hand mould dies",
      subtitle: "Manual Moulding Precision Tools",
      overlayText: "The Hand Mould Dies are used in manual sand molding processes to shape molds for metal casting. These dies allow skilled operators to form precise cavities and patterns by hand, making them ideal for low-volume production, prototype casting, and customized components requiring detailed workmanship.",
      borderColor: "border-slate-400",
      bgColor: "bg-slate-50",
      hoverColor: "hover:border-slate-500",
      accentColor: "from-slate-400 to-slate-500",
      images: [
        "/images/productgallary29.jpg"
      ]
    }
  ];

  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<number>(0)
  const [activeImage, setActiveImage] = useState<number>(0)

  const openLightbox = (sectionIdx: number, imgIdx: number) => {
    setActiveSection(sectionIdx)
    setActiveImage(imgIdx)
    setIsOpen(true)
  }

  const closeLightbox = () => setIsOpen(false)

  const goPrev = () => {
    const images = gallerySections[activeSection].images
    setActiveImage((prev) => (prev - 1 + images.length) % images.length)
  }

  const goNext = () => {
    const images = gallerySections[activeSection].images
    setActiveImage((prev) => (prev + 1) % images.length)
  }

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, activeSection])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900">
      <button
        onClick={handleBack}
        className="fixed top-6 left-6 inline-flex items-center justify-center p-3 border-2 border-brand text-slate-700 bg-white/95 backdrop-blur-md rounded-full shadow-lg hover:shadow-2xl hover:bg-slate-50 hover:scale-105 transition-all duration-300 z-50 group"
        aria-label="Back"
      >
        <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform duration-300" />
      </button>

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-10 pb-2">
        <div className="relative h-60 md:h-80 lg:h-96 mb-20 overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
          <img
            src="/images/herosection1.jpg"
            alt="Gallery header background"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/20" />
          <div className="relative text-center px-6 py-16 md:py-24">
            <div className="mb-2">
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Product Gallery
              </h3>
            </div>
            <p className="text-base md:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
              Explore our premium collection of precision tooling, patterns, and manufacturing solutions
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-4">
          {gallerySections.map((section, index) => (
            <div
              key={index}
              className={`relative group bg-white rounded-2xl border-2 ${section.borderColor} ${section.hoverColor} shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden metal-sheen`}
              style={{ animationDelay: `${index * 50}ms` }}
            >

              <div className={`${index < 2 ? 'p-2' : 'p-4'}`}>
                <div className={`text-center ${index === 0 ? 'mb-0' : index === 1 ? 'mb-0.5' : 'mb-4'}`}>
                 
                  <h3 className={`text-xl font-bold text-slate-800 ${index === 0 ? 'mb-0.5' : index === 1 ? 'mb-1' : 'mb-2'} leading-tight group-hover:text-brand transition-colors duration-300`}>
                    {section.title}
                  </h3>
                  <p className={`text-slate-600 font-medium ${index < 2 ? 'text-xs line-clamp-1' : 'text-sm'}`}>
                    {section.subtitle}
                  </p>
                </div>

                <div className={`relative ${index === 0 ? 'mb-0.5' : index === 1 ? 'mb-1' : 'mb-3'}`}>
                  <div className={`grid ${(index === 2 || index === 7) ? 'grid-cols-1' : 'grid-cols-2'} ${index === 0 ? 'gap-1' : index === 1 ? 'gap-1.5' : 'gap-2'}`}>
                    {section.images.map((image, imgIndex) => (
                      <button
                        key={imgIndex}
                        type="button"
                        onClick={() => openLightbox(index, imgIndex)}
                        className={`relative rounded-xl ${section.bgColor} ${index < 2 ? 'p-0' : 'p-1'} group/image overflow-hidden focus:outline-none focus:ring-2 focus:ring-brand/60 ${index > 2 && index !== 7 && section.images.length % 2 !== 0 && imgIndex === section.images.length - 1 ? 'col-span-2' : ''}`}
                        aria-label={`Open ${section.title} image ${imgIndex + 1}`}
                      >
                        <div className={`rounded-lg overflow-hidden border border-slate-200 shadow-md ${
                          (() => {
                            if (index === 0) return 'aspect-[4/3]'
                            if (index === 1) return 'aspect-[6/5]'
                            if (index === 2) return 'aspect-[16/10]'
                            if (index === 7) return 'aspect-[2/1]'
                            if (index === 8) return 'aspect-[6/5]'
                            const isOddLast = section.images.length % 2 !== 0 && imgIndex === section.images.length - 1
                            const isSpecial = section.title.startsWith('ARPHA line') || section.title === 'Hand mould dies'
                            if (isOddLast) return 'aspect-[2/1]'
                            return isSpecial ? 'aspect-[4/3]' : 'aspect-square'
                          })()
                        }`}>
                          <img
                            src={image}
                            alt={`${section.title} - View ${imgIndex + 1}`}
                            className="w-full h-full object-cover transform group-hover/image:scale-125 group-hover/image:rotate-2 transition-all duration-700 ease-out"
                            loading="lazy"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none"></div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-opacity duration-300">
                          <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 transform scale-0 group-hover/image:scale-100 transition-transform duration-300">
                            <Eye className="w-5 h-5 text-slate-800" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  {section.overlayText && (
                    <div className="pointer-events-none absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transform -translate-y-full group-hover:translate-y-0 transition-all duration-300 ease-out flex items-center justify-center text-center px-6 md:px-8">
                      <div className="max-w-md">
                        <div className="w-10 h-1 bg-yellow-400 mb-3 mx-auto" />
                        <p className="text-white/95 text-sm md:text-base leading-relaxed">
                          {section.overlayText}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              <div className={`absolute inset-0 bg-gradient-to-br ${section.accentColor} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
            </div>
          ))}
        </div>

        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={(e) => { if (e.currentTarget === e.target) closeLightbox() }}
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-lg bg-white/90 hover:bg-white shadow-lg border border-slate-200"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-slate-800" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goPrev() }}
              className="absolute left-4 md:left-8 p-3 rounded-full bg-white/90 hover:bg-white shadow-lg border border-slate-200"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 text-slate-800" />
            </button>

            <div className="w-full max-w-5xl">
              <div className="relative aspect-[16/10] md:aspect-[16/9] rounded-2xl overflow-hidden metallic-border bg-white">
                <img
                  src={gallerySections[activeSection].images[activeImage]}
                  alt={`Gallery image`}
                  className="w-full h-full object-contain bg-black/5"
                />
              </div>
              <div className="mt-3 text-center text-white/90 text-sm">
                {gallerySections[activeSection].title}
              </div>
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); goNext() }}
              className="absolute right-4 md:right-8 p-3 rounded-full bg-white/90 hover:bg-white shadow-lg border border-slate-200"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 text-slate-800" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

