import React from 'react'

const clients = [
  'MAHABAL METALS PVT LTD. SANGALI (MH), RUDRAPU',
  'MUKAND LTD, MUMBAI',
  'KHARAGPUR MRTAL REFORMING PVT LTD. KOLKATA',
  'COOPER CORPORATION LTD. SATARA.MH',
  'EMERSON CLIMATE TECHNOLOGY, KARAD.MH',
  'JAMANA AUTO INDUSTRIES LTD, GWALHER.',
  'RAYCHEM RPG PVT LTD, BARODA.GJ',
  'VARUN CASTINGS PVT LTD RAJKOT',
  'SUSHA FOUNDERS & ENGINEERS, SURAT. GJ',
  'MUTHA ENGINEERING GROUP.SATARA.MH',
  'KOHLER INDIA PVT LTD BHARUCH. GJ',
  'SOUTHERN INDIA STEELCAST PVT LTD. HOSUR (TN)',
  'IBCC INDUSTRIES (WI,USA/ AHEMADABAD)',
  'DUCAST FACTORY LLC , UAE (ABUDHABI/DUBAI)'
]
const smallLogoNames = new Set<string>([
  'JAMANA AUTO INDUSTRIES LTD, GWALHER.',
  'VARUN CASTINGS PVT LTD RAJKOT',
  'SOUTHERN INDIA STEELCAST PVT LTD. HOSUR (TN)'
])

const logoFiles = [
  'logo1.png',
  'logo2.png',
  'logo3.jpeg',
  'logo4.png',
  'logo5.png',
  'logo6.png',
  'logo7.png',
  'logo8.png',
  'logo9.png',
  'logo10.png',
  'logo11.png',
  'logo12.jpeg',
  'logo13.png',
  'logo14.png',
]

const logoMap: Record<string, string> = clients.reduce((acc, name, idx) => {
  const file = logoFiles[idx]
  if (file) acc[name] = `/images/${file}`
  return acc
}, {} as Record<string, string>)

export default function Clients(){
  return (
    <div className="bg-white dark:bg-slate-900">
      {/* Hero */}
      <div className="relative h-48 md:h-80 overflow-hidden rounded-b-2xl border-b border-slate-200 dark:border-slate-700">
        <img
          src="/images/ourclient1.jpg"
          alt="Our Clients"
          className="absolute inset-0 w-full h-full object-cover scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40 grid place-items-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">Our Clients</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Home &gt; Our Clients</div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {clients.map((name) => (
            <div key={name} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 flex flex-col items-center shadow-sm">
              <div className="w-full aspect-[5/3] grid place-items-center overflow-hidden rounded-md border border-slate-200 dark:border-slate-700 gradient-border">
                <img
                  src={logoMap[name] || 'https://dummyimage.com/300x180/ffffff/999999.png&text=Logo'}
                  alt={name}
                  className={`${smallLogoNames.has(name) ? 'max-h-20 md:max-h-24' : 'max-h-full'} max-w-full object-contain`}
                  loading="lazy"
                />
              </div>
              <div className="mt-3 text-center text-sm font-semibold text-slate-700 dark:text-slate-200">
                {name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}