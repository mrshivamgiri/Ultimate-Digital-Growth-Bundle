
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Bot, Layout, Globe, Search, Rocket, Zap, Database, Layers } from 'lucide-react';

const bundleContents = [
  {
    title: "200k+ ChatGPT Prompts",
    desc: "Master-level prompts for Marketing, Sales, Business, and Copywriting. No more 'staring at a blank screen'.",
    icon: <Bot className="w-6 h-6 text-yellow-400" />,
    color: "rgba(250, 204, 21, 0.2)"
  },
  {
    title: "500+ Elementor Templates",
    desc: "Ready-to-use professional website sections and full layouts for any niche. Drag, drop, and launch.",
    icon: <Layout className="w-6 h-6 text-blue-400" />,
    color: "rgba(96, 165, 250, 0.2)"
  },
  {
    title: "300+ WP Pro Plugins",
    desc: "Essential premium plugins for SEO, speed optimization, security, and advanced functionality.",
    icon: <Database className="w-6 h-6 text-green-400" />,
    color: "rgba(74, 222, 128, 0.2)"
  },
  {
    title: "100+ Shopify Themes",
    desc: "Premium, high-converting E-commerce themes designed to maximize your online store sales.",
    icon: <Layers className="w-6 h-6 text-purple-400" />,
    color: "rgba(192, 132, 252, 0.2)"
  },
  {
    title: "150+ Landing Pages",
    desc: "Psychologically optimized sales pages and funnels. Proven to convert visitors into buyers.",
    icon: <Zap className="w-6 h-6 text-pink-400" />,
    color: "rgba(244, 114, 182, 0.2)"
  },
  {
    title: "Automation (N8N/Make)",
    desc: "100+ automation workflows to put your business on autopilot and save 20+ hours weekly.",
    icon: <Rocket className="w-6 h-6 text-sky-400" />,
    color: "rgba(56, 189, 248, 0.2)"
  }
];

const iconVariants: Variants = {
  initial: { scale: 1, rotate: 0 },
  hover: { 
    scale: 1.2, 
    rotate: [0, -10, 10, 0],
    transition: { 
      type: "spring", 
      stiffness: 300, 
      damping: 10 
    } 
  }
};

const containerVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 }
  }),
  hover: {
    y: -12,
    transition: { duration: 0.3, ease: "easeOut" }
  }
};

const Features: React.FC = () => {
  const BUNDLE_LINK = "https://superprofile.bio/vp/udgb";

  const handleUnlock = () => {
    window.open(BUNDLE_LINK, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="vault" className="py-24 relative overflow-hidden bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-indigo-400 font-bold tracking-widest uppercase text-sm mb-4"
          >
            THE DIGITAL VAULT
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            What's inside the bundle?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            A curated collection designed to save you months of work and thousands of rupees in tool subscriptions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bundleContents.map((f, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="initial"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: true }}
              variants={containerVariants}
              className="glass p-10 rounded-[40px] border border-white/10 hover:border-indigo-500/50 transition-all duration-300 group cursor-default relative overflow-hidden"
            >
              <div 
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ 
                  background: `radial-gradient(circle at top right, ${f.color}, transparent 70%)` 
                }}
              />

              <motion.div 
                className="w-16 h-16 rounded-[24px] bg-white/5 flex items-center justify-center mb-8 border border-white/5 group-hover:bg-white/10 group-hover:border-white/20 transition-all shadow-inner relative z-10"
              >
                <motion.div variants={iconVariants}>
                  {f.icon}
                </motion.div>
                <div 
                  className="absolute inset-0 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 rounded-full"
                  style={{ backgroundColor: f.color }}
                />
              </motion.div>

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">{f.title}</h3>
                <p className="text-white/50 leading-relaxed text-base group-hover:text-white/70 transition-colors">{f.desc}</p>
              </div>

              <div className="absolute bottom-0 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent group-hover:via-indigo-500/80 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-white/40 font-medium mb-8">Plus 10+ Bonus Digital Tools & Resources worth ₹19,999</p>
          <button 
            onClick={handleUnlock}
            className="px-12 py-5 bg-white text-black font-black rounded-full hover:scale-105 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)] uppercase tracking-wider"
          >
            UNLOCK EVERYTHING NOW
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;
