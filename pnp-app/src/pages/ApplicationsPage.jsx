import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CtaBannerSection from '../components/CtaBannerSection';
import { applicationSections as sections } from '../data/applicationsData';

const heroPhotos = [
  ['/assets/trading/fabric-hero.webp', 'Luggage made with PNP coated fabric', 'object-[38%_center]'],
  ['/assets/manufacturing/use-active.webp', 'Runners in active wear', 'object-center'],
  ['/assets/trading/rack-hero.webp', 'Warehouse racking loaded with goods', 'object-[40%_center]'],
  ['/assets/trading/synwood-interior.webp', 'Room finished with Synwood panels and cabinets', 'object-[36%_center]'],
];

function Tile({ tile: [name, src, wide, detail, position = 'object-center'], contain, fullOnPhone }) {
  return (
    <li className={`group relative rounded-2xl overflow-hidden h-44 sm:h-60 lg:h-80 ${fullOnPhone ? 'max-lg:col-span-2' : ''} ${wide ? 'lg:col-span-2' : ''} ${contain ? 'bg-white ring-1 ring-neutral-200' : 'bg-neutral-100'}`}>
      <img src={src} alt={name} loading="lazy" className={`absolute inset-0 w-full transition-transform duration-700 group-hover:scale-105 ${contain ? 'h-[calc(100%-3rem)] object-contain p-4' : `h-full object-cover ${position}`}`} />
      {contain ? (
        <p className="absolute inset-x-0 bottom-0 h-12 px-4 flex items-center font-medium border-t border-neutral-200 bg-white max-sm:text-sm">{name}</p>
      ) : (
        <>
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 max-sm:p-3 text-white">
            <p className="font-medium leading-snug sm:text-lg">{name}</p>
            {detail && <p className="mt-0.5 text-sm leading-snug text-white/85 max-sm:text-xs">{detail}</p>}
          </div>
        </>
      )}
    </li>
  );
}

// Same columns and gaps as the photo grid, so every item lines up under a photo
function UseList({ title, items }) {
  return (
    <div>
      <h3 className="pb-3 border-b border-neutral-300 text-xs font-bold uppercase tracking-widest text-neutral-500">{title}</h3>
      <ul className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 lg:gap-x-4">
        {items.map((item) => (
          <li key={item} className="py-3 border-b border-neutral-200 font-medium leading-snug max-sm:text-sm">{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ApplicationsPage({ onOpenEnquiry }) {
  return (
    <div className="bg-white text-neutral-900">

      {/* Hero: four uses side by side, same text pattern as the division pages */}
      <section className="relative flex flex-col justify-end min-h-[calc(100svh-89px)] max-lg:min-h-[68svh] overflow-hidden text-white">
        <div className="absolute inset-0 grid grid-cols-2 lg:grid-cols-4 gap-0.5 bg-white">
          {heroPhotos.map(([src, alt, pos]) => (
            <div key={src} className="relative overflow-hidden"><img src={src} alt={alt} className={`absolute inset-0 w-full h-full object-cover ${pos}`} /></div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black via-black/65 to-transparent" />
        <div className="relative w-full flex flex-col lg:flex-row items-center justify-center gap-5 lg:gap-8 text-center px-4 md:px-8 pb-10 lg:pb-12">
          <h1 className="text-3xl xl:text-5xl font-medium tracking-tight max-lg:text-balance">Where Our <span className="text-[#fff100]">Products Work</span></h1>
        </div>
      </section>

      {/* One band per industry: heading and product links on top, then photos and uses at full width */}
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-20 border-b border-neutral-200 last-of-type:border-0">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 lg:py-20">
            <div className="grid lg:grid-cols-3 gap-6 lg:gap-4 lg:items-end">
              <div className="lg:col-span-2">
                <h2 className="text-3xl lg:text-5xl font-medium tracking-tight">{s.title[0]} <span className="text-[#ed1c23]">{s.title[1]}</span></h2>
                <p className="mt-4 max-w-2xl text-neutral-600 lg:text-lg leading-relaxed">{s.text}</p>
              </div>
              <ul className="border-t border-neutral-200">
                {s.products.map(([name, brand, to]) => (
                  <li key={to} className="border-b border-neutral-200">
                    <Link to={to} className="group flex items-center justify-between gap-4 py-3.5">
                      <span>
                        <span className="block text-xs font-bold uppercase tracking-widest text-[#ed1c23]">{brand}</span>
                        <span className="block mt-0.5 text-lg font-medium tracking-tight group-hover:text-[#ed1c23] transition-colors">{name}</span>
                      </span>
                      <span className="w-9 h-9 shrink-0 rounded-full ring-1 ring-[#ed1c23]/30 text-[#ed1c23] group-hover:bg-[#ed1c23] group-hover:text-white flex items-center justify-center transition-colors"><ArrowRight className="w-4 h-4" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
                {s.tiles.map((t, i) => <Tile key={t[0]} tile={t} contain={s.contain} fullOnPhone={i === 0 && s.tiles.length % 2 === 1} />)}
              </ul>
              {s.lists && (
                <div className="mt-8 grid gap-8">
                  {s.lists.map(([title, items]) => <UseList key={title} title={title} items={items} />)}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      <CtaBannerSection onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
