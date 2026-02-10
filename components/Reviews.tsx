
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Rahul Sharma",
    role: "Freelance UI/UX Designer",
    content: "I couldn't believe the value. The Elementor templates alone saved me 40+ hours on my last three client projects. For ₹199, this is a steal.",
    rating: 5,
    avatar: "RS"
  },
  {
    name: "Priya Patel",
    role: "Agency Owner",
    content: "The ChatGPT prompts are gold. We've integrated them into our content workflow and seen a massive jump in quality. Highly recommended for any digital agency.",
    rating: 5,
    avatar: "PP"
  },
  {
    name: "Arjun Mehta",
    role: "Full-stack Developer",
    content: "I usually build everything from scratch, but these themes and plugins are legit. Great for rapid prototyping and getting MVPs out the door fast.",
    rating: 5,
    avatar: "AM"
  },
  {
    name: "Sneha Kapur",
    role: "E-commerce Specialist",
    content: "The Shopify themes are modern and convert really well. The landing page templates are also very psychologically driven. Worth way more than the price.",
    rating: 5,
    avatar: "SK"
  },
  {
    name: "Vikram Singh",
    role: "Digital Marketer",
    content: "Honestly, I was skeptical because of the low price, but the instant delivery worked perfectly. The vault is organized and packed with quality.",
    rating: 5,
    avatar: "VS"
  },
  {
    name: "Ananya Iyer",
    role: "Content Creator",
    content: "Saved me so much time on SEO and copywriting. The automation workflows are the cherry on top. This bundle is an unfair advantage.",
    rating: 5,
    avatar: "AI"
  }
];

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-indigo-400 font-bold tracking-widest uppercase text-sm mb-4"
          >
            TESTIMONIALS
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Trusted by 5,000+ builders.
          </motion.h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            See what other professionals are saying about the Digital Growth Bundle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-[32px] border border-white/10 flex flex-col relative group"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>

              <p className="text-white/70 leading-relaxed mb-8 italic">
                "{review.content}"
              </p>

              <div className="mt-auto flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <p className="text-xs text-white/40">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-8 px-8 py-4 glass rounded-full border border-white/10">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#030303] bg-zinc-800 flex items-center justify-center overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="user" className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-[#030303] bg-indigo-600 flex items-center justify-center text-[10px] font-bold">
                +5k
              </div>
            </div>
            <p className="text-sm font-medium text-white/60">
              Join <span className="text-white font-bold">5,000+</span> others who have unlocked the vault.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
