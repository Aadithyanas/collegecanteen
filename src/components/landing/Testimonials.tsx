'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Computer Science Student",
    text: "CampusBite has completely changed my lunch breaks. The Biryani is better than most high-end restaurants!",
    avatar: "https://i.pravatar.cc/150?u=rahul",
    rating: 5
  },
  {
    name: "Sneha Patel",
    role: "MBA Final Year",
    text: "The speed of delivery is mind-blowing. I usually get my cold coffee before I even reach the cafeteria block.",
    avatar: "https://i.pravatar.cc/150?u=sneha",
    rating: 5
  },
  {
    name: "Kevin D'Souza",
    role: "B.Tech Sophomore",
    text: "Love the premium feel of the app and the food. It's affordable yet feels like a five-star dining experience.",
    avatar: "https://i.pravatar.cc/150?u=kevin",
    rating: 4
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">What Students <span className="text-gold italic">Love</span></h2>
          <p className="text-white/50 max-w-2xl mx-auto">Join thousands of students who have upgraded their daily dining experience with CampusBite.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-[2.5rem] relative"
            >
              <Quote className="absolute top-8 right-8 text-gold/20 w-12 h-12" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-lg text-white/80 mb-8 italic">"{t.text}"</p>

              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-gold/30" />
                <div>
                  <h4 className="font-bold">{t.name}</h4>
                  <p className="text-xs text-white/40">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
