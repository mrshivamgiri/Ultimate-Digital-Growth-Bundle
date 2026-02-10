
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

const FloatingCTA: React.FC = () => {
  const BUNDLE_LINK = "https://superprofile.bio/vp/udgb";

  const handleGetAccess = () => {
    window.open(BUNDLE_LINK, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <motion.button
        initial={{ y: 20, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleGetAccess}
        className="premium-btn flex items-center gap-3 px-8 py-5 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_auto] hover:bg-right transition-[background-position] duration-500 text-white font-black rounded-full shadow-[0_20px_40px_rgba(79,70,229,0.5)] border border-white/30 group"
      >
        <Zap className="w-5 h-5 fill-current text-yellow-300" />
        <span className="uppercase tracking-widest text-sm">Unlock Access — ₹199</span>
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </motion.button>
    </div>
  );
};

export default FloatingCTA;
