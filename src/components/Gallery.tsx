
import React from 'react';
import { ArrowLeft, Eye, Phone } from 'lucide-react';

function App() {
  const handleBack = () => {
    try { window.close(); } catch (e) { /* ignore */ }
    window.location.hash = '';
  };

  const gallerySections = [
    {
      title: "Shell Mould 2 Wheeler Cylinder Block",
      subtitle: "Precision Engineered Patterns",
      borderColor: "border-red-500",
      bgColor: "bg-red-50",
      hoverColor: "hover:border-red-600",
      accentColor: "from-red-500 to-red-600",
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
      borderColor: "border-green-500",
      bgColor: "bg-green-50",
      hoverColor: "hover:border-green-600",
      accentColor: "from-green-500 to-green-600",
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
      borderColor: "border-blue-500",
      bgColor: "bg-blue-50",
      hoverColor: "hover:border-blue-600",
      accentColor: "from-blue-500 to-blue-600",
      images: [
        "/images/productgallary11.jpg",
        "/images/productgallary12.jpg"
      ]
    },
    {
      title: "Shell Core-box 24X36 HPA - shooted",
      subtitle: "High Performance Core Shooting",
      borderColor: "border-violet-500",
      bgColor: "bg-violet-50",
      hoverColor: "hover:border-violet-600",
      accentColor: "from-violet-500 to-violet-600",
      images: [
        "/images/productgallary13.jpg",
        "/images/productgallary14.jpg",
        "/images/productgallary15.jpg"
      ]
    },
    {
      title: "Shell Core-box 24X24 HPA - shooted",
      subtitle: "Compact Core Shooting Solutions",
      borderColor: "border-orange-500",
      bgColor: "bg-orange-50",
      hoverColor: "hover:border-orange-600",
      accentColor: "from-orange-500 to-orange-600",
      images: [
        "/images/productgallary16.jpg",
        "/images/productgallary17.jpg",
        "/images/productgallary18.jpg"
      ]
    },
    {
      title: "STCK MOULD SHELL CORE BOX",
      subtitle: "Specialized Stack Mould Solutions",
      borderColor: "border-cyan-500",
      bgColor: "bg-cyan-50",
      hoverColor: "hover:border-cyan-600",
      accentColor: "from-cyan-500 to-cyan-600",
      images: [
        "/images/productgallary19.jpg",
        "/images/productgallary20.jpg",
        "/images/productgallary21.jpg"
      ]
    },
    {
      title: "ARPHA line, Green-sand Patterns with Gating",
      subtitle: "Advanced Green-sand Pattern Systems",
      borderColor: "border-pink-500",
      bgColor: "bg-pink-50",
      hoverColor: "hover:border-pink-600",
      accentColor: "from-pink-500 to-pink-600",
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
      borderColor: "border-teal-500",
      bgColor: "bg-teal-50",
      hoverColor: "hover:border-teal-600",
      accentColor: "from-teal-500 to-teal-600",
      images: [
        "/images/productgallary26.jpg",
        "/images/productgallary27.jpg"
      ]
    },
    {
      title: "Hand mould dies",
      subtitle: "Manual Moulding Precision Tools",
      borderColor: "border-amber-500",
      bgColor: "bg-amber-50",
      hoverColor: "hover:border-amber-600",
      accentColor: "from-amber-500 to-amber-600",
      images: [
        "/images/productgallary29.jpg"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900">
      <button
        onClick={handleBack}
        className="fixed top-6 left-6 inline-flex items-center gap-2 px-5 py-3 border-2 border-emerald-500 text-emerald-700 bg-white/95 backdrop-blur-md rounded-xl shadow-lg hover:shadow-2xl hover:bg-emerald-50 hover:scale-105 transition-all duration-300 font-semibold z-50 group"
        aria-label="Back to website"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
        Back to Site
      </button>

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-20 pb-2">
        <div className="text-center mb-20">
          <div className="mb-2">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-800">
              Product Gallery
            </h3>
          </div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Explore our premium collection of precision tooling, patterns, and manufacturing solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-4">
          {gallerySections.map((section, index) => (
            <div
              key={index}
              className={`relative group bg-white rounded-2xl border-2 ${section.borderColor} ${section.hoverColor} shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${section.accentColor}`}></div>

              <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-inherit rounded-tl-xl opacity-50"></div>
              <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-inherit rounded-tr-xl opacity-50"></div>
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-inherit rounded-bl-xl opacity-50"></div>
              <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-inherit rounded-br-xl opacity-50"></div>

              <div className="p-6">
                <div className="text-center mb-6">
                 
                  <h3 className="text-xl font-bold text-slate-800 mb-2 leading-tight group-hover:text-emerald-700 transition-colors duration-300">
                    {section.title}
                  </h3>
                  <p className="text-sm text-slate-600 font-medium">
                    {section.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  {section.images.map((image, imgIndex) => (
                    <div
                      key={imgIndex}
                      className={`relative rounded-xl ${section.bgColor} p-1 group/image overflow-hidden`}
                    >
                      <div className="aspect-square rounded-lg overflow-hidden border border-slate-200 shadow-md">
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
                    </div>
                  ))}
                </div>

                <div className="text-center pt-4 border-t border-slate-200">
                  <div className="inline-flex items-center gap-2 text-sm text-slate-500 font-semibold">
                    <Eye className="w-4 h-4" />
                    <span>{section.images.length} High Quality Images</span>
                  </div>
                </div>
              </div>

              <div className={`absolute inset-0 bg-gradient-to-br ${section.accentColor} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
            </div>
          ))}
        </div>

    
      </div>
    </div>
  );
}

export default App;
