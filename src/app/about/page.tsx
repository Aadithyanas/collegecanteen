'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Target, Users, Zap, Heart, ShieldCheck, Truck } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Our <span className="text-gold italic">Story</span></h1>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              CampusBite started with a simple observation: students deserve better food. Long queues, inconsistent quality, and limited options shouldn't be the norm for the bright minds of tomorrow.
            </p>
            <p className="text-lg text-white/60 mb-10 leading-relaxed">
              We've partnered with the best chefs and utilized cutting-edge technology to bring a premium, digital-first dining experience right to your campus. From fresh ingredients to lightning-fast delivery, every aspect of CampusBite is designed with the student lifestyle in mind.
            </p>
            <div className="flex items-center gap-8 border-t border-white/5 pt-8">
              <div>
                <h4 className="text-3xl font-black text-gold">2024</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Founded</p>
              </div>
              <div>
                <h4 className="text-3xl font-black text-gold">50+</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Chefs</p>
              </div>
              <div>
                <h4 className="text-3xl font-black text-gold">100k+</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Meals Served</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-square glass rounded-[4rem] p-4 relative z-10 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800&auto=format&fit=crop" 
                className="w-full h-full object-cover rounded-[3rem]"
                alt="Kitchen"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold/20 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="mb-32">
          <h2 className="text-center text-3xl md:text-5xl font-black mb-20 tracking-tighter">Our Core <span className="text-gold italic">Values</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Speed", desc: "We know your schedule is tight. We deliver faster than your professor can finish a slide." },
              { icon: Heart, title: "Quality", desc: "Only the freshest ingredients make it into our kitchen. No compromises, ever." },
              { icon: ShieldCheck, title: "Hygiene", desc: "Our kitchens are ISO certified and maintain 5-star safety standards." },
              { icon: Users, title: "Community", desc: "We are built by students, for students. We understand your cravings." },
              { icon: Target, title: "Precision", desc: "Every order is tracked and delivered precisely where you need it." },
              { icon: Truck, title: "Service", desc: "24/7 support to ensure your dining experience is nothing short of perfect." }
            ].map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-10 rounded-[3rem] border border-white/5 hover:border-gold/20 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold mb-8 group-hover:gold-gradient group-hover:text-black transition-all">
                  <value.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-white/50 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="gold-gradient p-16 md:p-24 rounded-[4rem] text-center text-black">
          <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Ready to Taste the Gold?</h2>
          <p className="text-xl font-medium mb-12 opacity-80 max-w-2xl mx-auto">Join the campus dining revolution today and experience food like never before.</p>
          <Link href="/menu" className="bg-black text-white px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-all inline-block shadow-2xl">
            Order Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
