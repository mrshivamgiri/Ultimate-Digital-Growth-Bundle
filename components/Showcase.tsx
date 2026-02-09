
import React from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, Equal, TrendingUp } from 'lucide-react';

const PriceItem = ({ label, price, delay }: { label: string, price: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className="flex justify-between items-center py-4 border-b border-white/5"
  >
    <span className="text-white/60 font-medium">{label}</span>
    <span className="text-white font-bold">{price}</span>
  </motion.div>
);

const Showcase: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Stop buying expensive tools separately.</h2>
            <p className="text-xl text-white/60 mb-10 leading-relaxed">
              If you were to buy each asset individually, it would cost you a fortune. We've negotiated, curated, and bundled everything into one single, powerful package.
            </p>
            
            <div className="glass p-8 rounded-[32px] border border-white/10 mb-8">
              <PriceItem label="200k+ ChatGPT Prompts" price="₹10,000+" delay={0.1} />
              <PriceItem label="WP Templates & Plugins" price="₹27,000+" delay={0.2} />
              <PriceItem label="Shopify Premium Themes" price="₹15,000+" delay={0.3} />
              <PriceItem label="SEO & Automation Tools" price="₹12,999+" delay={0.4} />
              <div className="flex justify-between items-center pt-6">
                <span className="text-xl font-bold text-white">Total Value</span>
                <span className="text-3xl font-black text-white line-through opacity-30">₹49,999+</span>
              </div>
              <div className="flex justify-between items-center mt-2 p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                <span className="text-xl font-bold text-indigo-400">Launch Price</span>
                <span className="text-4xl font-black text-white">₹199</span>
              </div>
            </div>
            
            <p className="text-indigo-300 font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              You save over ₹49,800 today.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-purple-500/20 blur-[100px] rounded-full" />
            <div className="glass rounded-[40px] p-10 border border-white/20 relative z-10">
              <h3 className="text-3xl font-display font-bold mb-8">Why this bundle?</h3>
              <div className="space-y-8">
                {[
                  { title: "Save Thousands", text: "End your monthly subscription fatigue. Get lifetime access to premium assets.", icon: <Minus className="text-red-400" /> },
                  { title: "Deliver 10x Faster", text: "Don't build from scratch. Use proven templates to finish client work in hours.", icon: <Plus className="text-green-400" /> },
                  { title: "Lifetime Updates", text: "Pay once, and get future updates to prompts and templates for free.", icon: <Equal className="text-blue-400" /> }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-white/50 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
