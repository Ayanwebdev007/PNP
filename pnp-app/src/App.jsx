import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import VideoModal from './components/VideoModal';
import SynwoodModal from './components/SynwoodModal';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PanIndiaReachPage from './pages/PanIndiaReachPage';
import NytexDivisionPage from './pages/NytexDivisionPage';
import NytexProductsPage from './pages/NytexProductsPage';
import TradingPage from './pages/TradingPage';
import TradingBrandPage from './pages/TradingBrandPage';
import TradingProductPage from './pages/TradingProductPage';
import RetailPage from './pages/RetailPage';
import RetailBrandsPage from './pages/RetailBrandsPage';
import ApplicationsPage from './pages/ApplicationsPage';
import MediaPage from './pages/MediaPage';
import DownloadsPage from './pages/DownloadsPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  // key changes on every click, so clicking the same section link twice scrolls again
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const element = document.getElementById(hash.slice(1));
    if (!element) return;
    element.scrollIntoView({ behavior: 'smooth' });

    // Photos above the section load late and push it down: once the scroll
    // settles, correct it. Stops as soon as the visitor scrolls themselves.
    let lastY = -1;
    const timer = setInterval(() => {
      const settled = window.scrollY === lastY;
      lastY = window.scrollY;
      const offset = element.getBoundingClientRect().top - parseFloat(getComputedStyle(element).scrollMarginTop);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (settled && Math.abs(offset) > 4 && !(atBottom && offset > 0)) element.scrollIntoView({ behavior: 'smooth' });
    }, 200);
    const stop = () => clearInterval(timer);
    const timeout = setTimeout(stop, 5000);
    const events = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    events.forEach((e) => window.addEventListener(e, stop, { passive: true }));

    return () => {
      stop();
      clearTimeout(timeout);
      events.forEach((e) => window.removeEventListener(e, stop));
    };
  }, [pathname, hash, key]);

  return null;
}

import Lenis from 'lenis';

export default function App() {
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [synwoodModalOpen, setSynwoodModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const handleOpenEnquiry = (productName = '') => {
    setSelectedProduct(productName);
    setEnquiryModalOpen(true);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white font-sans text-slate-800 antialiased selection:bg-red-600 selection:text-white">
        
        {/* Top Navbar */}
        <Navbar onOpenEnquiry={handleOpenEnquiry} />

        {/* Main Content Area */}
        <main className="flex-1">
          <Routes>
            <Route 
              path="/" 
              element={
                <HomePage 
                  onOpenEnquiry={handleOpenEnquiry} 
                  onOpenVideoModal={() => setVideoModalOpen(true)}
                  onOpenSynwoodModal={() => setSynwoodModalOpen(true)}
                />
              } 
            />
            <Route path="/about" element={<AboutPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/about/pan-india-reach" element={<PanIndiaReachPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/manufacturing" element={<Navigate to="/manufacturing/nytex-division" replace />} />
            <Route path="/manufacturing/nytex-division" element={<NytexDivisionPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/manufacturing/nytex-products" element={<NytexProductsPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/trading" element={<TradingPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/trading/distribution" element={<Navigate to="/trading/jaquar" replace />} />
            {/* PNP's own products moved onto one brand page */}
            <Route path="/trading/racking/*" element={<Navigate to="/trading/pnp/warehouse-racking" replace />} />
            <Route path="/trading/fabric/*" element={<Navigate to="/trading/pnp/coated-fabric" replace />} />
            <Route path="/trading/webbings/*" element={<Navigate to="/trading/pnp/webbings" replace />} />
            <Route path="/trading/label-tapes/*" element={<Navigate to="/trading/pnp/label-tapes" replace />} />
            <Route path="/trading/:brandId" element={<TradingBrandPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/trading/:brandId/:productId" element={<TradingProductPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/retail" element={<RetailPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/retail/brands" element={<RetailBrandsPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/application" element={<ApplicationsPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/applications" element={<ApplicationsPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/media" element={<MediaPage onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/certifications" element={<Navigate to="/media" replace />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Corporate Footer */}
        <Footer />

        {/* All Modals */}
        <EnquiryModal
          isOpen={enquiryModalOpen}
          onClose={() => setEnquiryModalOpen(false)}
          initialProduct={selectedProduct}
        />

        <VideoModal
          isOpen={videoModalOpen}
          onClose={() => setVideoModalOpen(false)}
        />

        <SynwoodModal
          isOpen={synwoodModalOpen}
          onClose={() => setSynwoodModalOpen(false)}
        />

      </div>
    </Router>
  );
}
