import React, { useState } from 'react';
import { ArrowRight, ZoomIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ArticleModal from './ArticleModal';
import { mediaArticles } from '../data/mediaData';

export default function MediaSection() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-16 lg:py-24 bg-slate-50 text-slate-900 border-t border-slate-200" id="media">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header Section */}
        <motion.div 
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#ed1c23]"></span>
              <span className="text-xs lg:text-sm font-bold tracking-[0.2em] text-[#ed1c23] uppercase">
                In The Media
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-slate-900 leading-tight">
              Recognised <span className="text-slate-400">Nationwide.</span>
            </h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-xl">
              Our journey, leadership, and industrial impact have been featured by India's top publications.
            </p>
          </div>

          <Link to="/media" className="hidden md:inline-flex items-center gap-2 text-sm font-bold text-[#ed1c23] hover:text-red-700 transition-colors group">
            <span>View All Media</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Articles Grid */}
        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          {mediaArticles.map((article) => (
            <motion.div 
              key={article.id}
              variants={cardVariants}
              onClick={() => setSelectedArticle(article)}
              className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-slate-200 flex flex-col h-[220px] sm:h-[300px] lg:h-[360px]"
            >
              {/* Article Image Background */}
              <div className="absolute inset-0 w-full h-full bg-slate-100 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.headline} 
                  className={`w-full h-full object-cover ${article.objectPosition || 'object-left-top'} transform group-hover:scale-105 transition-transform duration-700 ease-out`}
                />
              </div>

              {/* Precise Bottom White Gradient Overlay */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 pointer-events-none" 
                style={{ background: 'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 50%, rgba(255,255,255,0) 100%)' }}
              />

              {/* Hover Zoom Icon */}
              <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-white/50 backdrop-blur-md p-1.5 sm:p-2 rounded-full text-slate-800 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform lg:scale-90 group-hover:scale-110 shadow-sm">
                <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>

              {/* Content */}
              <div className="relative mt-auto p-4 sm:p-6 md:p-8 flex justify-center items-center">
                {/* Channel Logo */}
                <img src={article.logo} alt={article.channel} className={`${article.logoClass || 'h-5 sm:h-8'} object-contain group-hover:scale-110 transition-transform duration-300 mix-blend-multiply`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile View All Link */}
        <motion.div 
          className="mt-8 md:hidden flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link to="/media" className="inline-flex items-center gap-2 text-sm font-bold text-[#ed1c23] hover:text-red-700 transition-colors">
            <span>View All Media</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>

      <ArticleModal key={selectedArticle?.id} article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </section>
  );
}
