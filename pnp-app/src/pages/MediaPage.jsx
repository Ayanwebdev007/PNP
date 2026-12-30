import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import ArticleModal from '../components/ArticleModal';
import CtaBannerSection from '../components/CtaBannerSection';
import { mediaArticles } from '../data/mediaData';

// Newest first on this page; the home section keeps its own order.
const articles = ['bt2', 'bt1', 'forbes', 'et'].map((id) => mediaArticles.find((a) => a.id === id));

export default function MediaPage({ onOpenEnquiry }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="bg-white text-neutral-900">

      {/* Hero: the Times award, same pattern as the division pages */}
      <section className="relative flex flex-col justify-end min-h-[calc(100svh-89px)] max-lg:min-h-[68svh] overflow-hidden text-white">
        <img src="/assets/media/times-award.webp" alt="Mr. Pawan Kaushik receiving the Times Inspiring Entrepreneurs award from The Times of India" className="absolute inset-0 w-full h-full object-cover object-[54%_max(-13vw,100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black via-black/65 to-transparent" />
        <div className="relative w-full flex flex-col lg:flex-row items-center justify-center gap-5 lg:gap-8 text-center px-4 md:px-8 pb-10 lg:pb-12">
          <h1 className="text-3xl xl:text-5xl font-medium tracking-tight">Recognised <span className="text-[#fff100]">Nationwide</span></h1>
        </div>
      </section>

      {/* Times recognition */}
      <section aria-label="The Times of India" className="bg-[#ed1c23] text-white">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-6 lg:py-8 flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-10">
          <p className="text-2xl lg:text-4xl font-medium tracking-tight text-[#fff100]">Times Inspiring Entrepreneurs</p>
          <p className="md:text-right lg:text-lg leading-snug">Mr. Pawan Kaushik, honoured on stage<br className="max-md:hidden" /> by The Times of India</p>
        </div>
      </section>

      {/* Articles: the whole clipping is visible, click to read */}
      <section id="articles" className="scroll-mt-24 py-12 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <h2 className="text-center text-3xl lg:text-5xl font-medium tracking-tight">PNP in <span className="text-[#ed1c23]">the Press</span></h2>

          <ul className="mt-8 lg:mt-12 grid md:grid-cols-2 gap-x-6 lg:gap-x-10 gap-y-10 lg:gap-y-14">
            {articles.map((a) => (
              <li key={a.id}>
                <button onClick={() => setSelected(a)} className="group block w-full text-left">
                  <span className="block rounded-2xl ring-1 ring-neutral-200 group-hover:ring-[#ed1c23] bg-neutral-100 p-4 sm:p-6 lg:p-8 transition-shadow">
                    <img src={a.image} alt={`${a.channel} clipping: ${a.headline}`} loading="lazy" className="w-full aspect-[1600/1155] object-contain bg-white shadow-md" />
                  </span>
                  <span className="mt-5 flex items-center justify-between gap-4 h-9">
                    <img src={a.logo} alt={a.channel} className={`${a.id === 'et' ? 'h-8 lg:h-9' : 'h-6 lg:h-7'} w-auto object-contain mix-blend-multiply`} />
                    <span className="text-sm text-neutral-500 text-right">{a.section ? `${a.section}, ${a.date}` : a.date}</span>
                  </span>
                  <span className="mt-3 pt-4 border-t border-neutral-200 block text-xl lg:text-2xl font-medium tracking-tight group-hover:text-[#ed1c23] transition-colors">{a.headline}</span>
                  <span className="mt-1.5 block text-neutral-600">{a.summary}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#ed1c23]">Read Article <ArrowRight className="w-4 h-4" /></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ArticleModal key={selected?.id} article={selected} onClose={() => setSelected(null)} />
      <CtaBannerSection onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
