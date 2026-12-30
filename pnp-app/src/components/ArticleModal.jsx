import React, { useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

// Full-size reader for a press clipping. Used by the home media section and the Media page.
export default function ArticleModal({ article, onClose }) {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (!article) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label={article.headline} data-lenis-prevent className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm cursor-pointer" onClick={onClose} />

      <div className="relative w-full max-w-5xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10">
        <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-white shadow-sm z-20">
          <div className="flex items-center gap-3">
            <img src={article.logo} alt={article.channel} className={`${article.logoClass || 'h-6'} object-contain`} />
            <span className="text-sm font-medium text-slate-500 hidden sm:inline-block">| {article.headline}</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setIsZoomed(!isZoomed)} className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-bold text-slate-700 transition-colors flex items-center gap-1">
              <ZoomIn className="w-3.5 h-3.5" />
              {isZoomed ? 'Zoom Out' : 'Zoom In'}
            </button>
            <button autoFocus onClick={onClose} aria-label="Close article" className="p-1.5 bg-slate-100 hover:bg-red-50 hover:text-red-600 rounded-full text-slate-600 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* justify-start while zoomed, so the left edge of the page can still be reached */}
        <div className={`overflow-auto p-4 md:p-8 bg-slate-100 flex items-start ${isZoomed ? 'justify-start' : 'justify-center'}`}>
          <img
            src={article.image}
            alt={`${article.channel}: ${article.headline}`}
            onClick={() => setIsZoomed(!isZoomed)}
            className={`bg-white shadow-md transition-all duration-300 ${isZoomed ? 'w-[300%] sm:w-[150%] md:w-[200%] max-w-none cursor-zoom-out' : 'w-full max-w-full h-auto cursor-zoom-in'}`}
          />
        </div>
      </div>
    </div>
  );
}
