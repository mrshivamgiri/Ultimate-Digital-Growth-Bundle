
import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Briefcase, Code, Megaphone, Users, Layout } from 'lucide-react';

const audiences = [
  { label: "Freelancers", icon: <UserCheck className="text-indigo-400" />, text: "Deliver high-quality work to your clients 10x faster." },
  { label: "Agencies", icon: <Briefcase className="text-purple-400" />, text: "Scale your output without increasing your overhead costs." },
  { label: "Developers", icon: <Code className="text-sky-400" />, text: "Grab pre-built blocks and themes to launch projects tonight." },
  { label: "Marketers", icon: <Megaphone className="text-pink-400" />, text: "Access high-converting copy and landing page templates." },
  { label: "Business Owners", icon: <Users className="text-green-400" />, text: "Set up professional workflows without needing tech skills." },
  { label: "Store Owners", icon: <Layout className="text-yellow-400" />, text: "Convert more browsers into buyers with premium themes." }
];

const Audience: React.FC = () => {
  return (
    <section className="py-24 bg-white/[0.01]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Is this for you?</h2>
          <p className="text-white/50 text-lg">If you work online — this bundle is your unfair advantage.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((a, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass p-8 rounded-3xl border border-white/5 flex items-start gap-6 hover:bg-white/[0.05] transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                {a.icon}
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">{a.label}</h4>
                <p className="text-white/40 leading-relaxed">{a.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Audience;
