
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const BUNDLE_LINK = "https://superprofile.bio/vp/udgb";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleGetBundle = () => {
    window.open(BUNDLE_LINK, '_blank', 'noopener,noreferrer');
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
      <div className="container mx-auto px-6">
        <div className={`flex items-center justify-between px-6 py-3 rounded-full transition-all ${isScrolled ? 'glass shadow-2xl backdrop-blur-md' : 'bg-transparent'}`}>
          <div className="flex items-center gap-3">
            <img 
              src="https://picasso.cosmofeed.com/picture-profile.s3-ap-south-1.amazonaws.com/my_image1770708868-2026-10-02-07-34-29.png?w=600&&q=100" 
              alt="Logo" 
              className="w-8 h-8 rounded-lg object-cover shadow-lg"
            />
            <span className="text-xl font-display font-bold tracking-tight">UDGB</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-white/70 uppercase tracking-widest">
            <button onClick={() => scrollTo('vault')} className="hover:text-white transition-colors">What's Inside</button>
            <button onClick={() => scrollTo('faq')} className="hover:text-white transition-colors">FAQ</button>
            <button onClick={() => scrollTo('reviews')} className="hover:text-white transition-colors">Reviews</button>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={handleGetBundle}
              className="premium-btn px-5 py-2.5 bg-white text-black text-xs font-black rounded-full hover:bg-white transition-all flex items-center gap-2 group uppercase tracking-widest"
            >
              Get Bundle — ₹199
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/10 py-8 px-6 md:hidden flex flex-col gap-6 text-lg font-medium"
        >
          <button onClick={() => scrollTo('vault')} className="text-left">What's Inside</button>
          <button onClick={() => scrollTo('faq')} className="text-left">FAQ</button>
          <button onClick={() => scrollTo('reviews')} className="text-left">Reviews</button>
          <button 
            onClick={handleGetBundle}
            className="premium-btn w-full py-4 bg-white text-black font-bold rounded-xl mt-4 text-center"
          >
            Get Bundle — ₹199
          </button>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
