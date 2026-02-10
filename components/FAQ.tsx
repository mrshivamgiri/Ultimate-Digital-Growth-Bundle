
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: "Is this a one-time payment?", a: "Yes! There are no hidden costs or monthly subscriptions. Pay ₹199 once and get lifetime access to all files and future updates." },
  { q: "How will I receive the files?", a: "Instantly! Once your payment is successful, you will receive a confirmation email with a direct link to the Digital Growth Vault where you can download everything." },
  { q: "Can I use these for client projects?", a: "Absolutely. All assets come with a commercial use license, allowing you to use them for your own business or client work." },
  { q: "Do I need technical skills?", a: "No. Everything is beginner-friendly. Prompts are copy-paste, and templates come with easy installation guides." },
  { q: "Is my payment secure?", a: "100%. We use industry-standard encrypted payment gateways. You can pay via UPI, Credit/Debit cards, Net Banking, or Wallets." }
];

const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const BUNDLE_LINK = "https://superprofile.bio/vp/udgb";

  const handleClaimAccess = () => {
    window.open(BUNDLE_LINK, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="faq" className="py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-white/40">Everything you need to know about the bundle.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-3xl border border-white/10 overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full p-8 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
              >
                <span className="text-xl font-bold">{faq.q}</span>
                {openIdx === i ? <Minus className="text-white/40" /> : <Plus className="text-white/40" />}
              </button>
              <AnimatePresence>
                {openIdx === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-8 text-white/50 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        
        <div className="mt-20 p-12 glass rounded-[40px] border border-indigo-500/20 text-center relative overflow-hidden">
           <div className="absolute inset-0 bg-indigo-500/5 blur-[50px] pointer-events-none" />
           <h3 className="text-3xl md:text-4xl font-display font-bold mb-6">Ready to scale your digital presence?</h3>
           <p className="text-white/60 mb-10 max-w-xl mx-auto">This price will increase back to ₹1,999 in the next 24 hours. Don't wait until it's too late.</p>
           <button 
            onClick={handleClaimAccess}
            className="premium-btn px-12 py-5 bg-white text-black font-black rounded-full hover:scale-105 transition-all text-xl shadow-[0_0_50px_rgba(255,255,255,0.2)]"
           >
              CLAIM YOUR ACCESS FOR ₹199
           </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
