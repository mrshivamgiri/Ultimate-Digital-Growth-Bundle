
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Showcase from './components/Showcase';
import AICopilot from './components/AICopilot';
import Footer from './components/Footer';
import Audience from './components/Audience';
import FAQ from './components/FAQ';
import TrustBar from './components/TrustBar';

const BackgroundStars: React.FC = () => {
  const stars = useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      size: Math.random() * 1.5 + 0.5,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.2,
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="star star-twinkle"
          style={{
            width: star.size,
            height: star.size,
            top: star.top,
            left: star.left,
            '--duration': `${star.duration}s`,
            opacity: star.opacity,
            // Fixed: changed 'i' to 'star.id' as 'i' was not defined in this map context
            background: star.id % 3 === 0 ? '#a5b4fc' : 'white', // Slight color variance
            boxShadow: star.size > 1 ? '0 0 3px rgba(255,255,255,0.4)' : 'none',
          } as any}
        />
      ))}
    </div>
  );
};

const MotionBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#030303]">
      {/* Primary Deep Nebula */}
      <motion.div 
        animate={{ 
          x: [-20, 40, -20],
          y: [-30, 20, -30],
          rotate: [0, 90, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[20%] -left-[10%] w-[80%] h-[80%] bg-indigo-600/10 blur-[180px] rounded-[40%]" 
      />
      
      {/* Secondary Vibrant Flow */}
      <motion.div 
        animate={{ 
          x: [20, -40, 20],
          y: [30, -20, 30],
          rotate: [0, -90, 0],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-[20%] -right-[10%] w-[70%] h-[70%] bg-purple-600/10 blur-[180px] rounded-[30%]" 
      />

      {/* Tertiary Accent Blob */}
      <motion.div 
        animate={{ 
          x: [-50, 50, -50],
          y: [50, -50, 50],
          opacity: [0.05, 0.15, 0.05]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] left-[20%] w-[40%] h-[40%] bg-blue-500/10 blur-[150px] rounded-full" 
      />

      {/* Centered Mood Light */}
      <motion.div 
        animate={{ 
          scale: [0.8, 1.1, 0.8],
          opacity: [0.03, 0.08, 0.03]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-white/5 blur-[200px] rounded-full" 
      />

      {/* Grid Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay" 
        style={{ 
          backgroundImage: `radial-gradient(#ffffff 0.5px, transparent 0.5px)`, 
          backgroundSize: '48px 48px' 
        }} 
      />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303] opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-transparent to-[#030303] opacity-40" />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen selection:bg-indigo-500/30">
      <MotionBackground />
      <BackgroundStars />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <TrustBar />
        <Showcase />
        <Features />
        <Audience />
        <FAQ />
        <AICopilot />
      </main>

      <Footer />
    </div>
  );
};

export default App;
