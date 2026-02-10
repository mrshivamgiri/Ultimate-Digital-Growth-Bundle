
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const BUNDLE_LINK = "https://superprofile.bio/vp/udgb";

  const handleGetAccess = () => {
    window.open(BUNDLE_LINK, '_blank', 'noopener,noreferrer');
  };

  const scrollToVault = () => {
    const el = document.getElementById('vault');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-sm font-bold text-indigo-300 mb-8"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>LIMITED LAUNCH OFFER — 95% OFF</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-8xl font-display font-bold tracking-tight mb-8 max-w-5xl mx-auto leading-[1.1]"
        >
          The Ultimate <br />
          <span className="gradient-text">Digital Growth Bundle.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-2xl text-white/70 max-w-3xl mx-auto mb-12 font-medium"
        >
          Everything Freelancers, Agencies & Developers need to build, sell & scale online. 
          Worth <span className="text-white line-through opacity-50">₹49,999+</span> — Get it for just <span className="text-indigo-400 font-bold">₹199</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <button 
              onClick={handleGetAccess}
              className="premium-btn w-full sm:w-auto px-10 py-5 bg-white text-black font-extrabold rounded-full hover:bg-white transition-all flex items-center justify-center gap-3 text-xl group shadow-[0_0_50px_rgba(79,70,229,0.3)] hover:shadow-[0_0_60px_rgba(79,70,229,0.5)]"
            >
              GET INSTANT ACCESS — ₹199
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={scrollToVault}
              className="w-full sm:w-auto px-8 py-5 glass text-white font-bold rounded-full hover:bg-white/10 transition-all text-lg"
            >
              See what's inside
            </button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/50 font-medium">
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> One-time payment</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Lifetime access</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Instant Email Delivery</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-24 relative max-w-6xl mx-auto"
        >
          <div className="absolute inset-0 bg-indigo-500/20 blur-[120px] rounded-full" />
          <div className="relative glass rounded-[40px] p-6 overflow-hidden shadow-2xl border border-white/20">
             <div className="bg-zinc-900 rounded-[32px] overflow-hidden aspect-[16/9] flex items-center justify-center relative">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" 
                  alt="Bundle Preview" 
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 w-full max-w-4xl">
                      {[
                        { label: "Prompts", val: "200k+", sub: "ChatGPT/AI" },
                        { label: "Templates", val: "500+", sub: "WordPress" },
                        { label: "Themes", val: "100+", sub: "Shopify" },
                        { label: "Sales Pages", val: "150+", sub: "High-Conv" }
                      ].map((item, idx) => (
                        <motion.div 
                          key={idx}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1 + (idx * 0.1) }}
                          className="glass p-6 rounded-3xl border border-white/20 text-center backdrop-blur-xl"
                        >
                          <p className="text-3xl font-black text-white mb-1">{item.val}</p>
                          <p className="text-xs font-bold text-indigo-300 uppercase tracking-widest">{item.label}</p>
                          <p className="text-[10px] text-white/40 mt-1 uppercase">{item.sub}</p>
                        </motion.div>
                      ))}
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 blur-[200px] pointer-events-none rounded-full" />
    </section>
  );
};

export default Hero;
