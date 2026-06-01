'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, Star, Clock, ShieldCheck } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gold/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold tracking-widest uppercase mb-6"
          >
            <Star className="w-3 h-3 fill-gold" />
            Voted #1 Campus Canteen 2026
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Fuel Your Ambition <br />
            With <span className="text-gold italic">Premium</span> Bites.
          </h1>
          
          <p className="text-lg text-white/60 mb-10 max-w-lg leading-relaxed">
            Experience college dining redefined. Fresh ingredients, gourmet flavors, 
            and lightning-fast delivery to your lecture hall or hostel.
          </p>

          <div className="flex flex-col sm:row items-center gap-4">
            <Link href="/menu" className="btn-gold px-8 py-4 flex items-center gap-2 group w-full sm:w-auto justify-center">
              Explore Menu
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/offers" className="px-8 py-4 border border-white/10 rounded-full hover:bg-white/5 transition-all w-full sm:w-auto text-center">
              View Offers
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-8 grayscale opacity-50">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">5k+</span>
              <span className="text-xs uppercase tracking-wider text-white/50">Daily Orders</span>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">4.9/5</span>
              <span className="text-xs uppercase tracking-wider text-white/50">Student Rating</span>
            </div>
          </div>
        </motion.div>

        {/* Hero Image / Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 hidden lg:block"
        >
          <div className="relative aspect-square">
            {/* Main Image Plate */}
            <div className="absolute inset-0 bg-gold/20 rounded-full blur-3xl animate-pulse" />
            <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden border border-white/10 glass p-4">
              <Image 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop" 
                alt="Premium Food"
                fill
                className="object-cover rounded-2xl"
              />
            </div>

            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-2xl z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <ShieldCheck className="text-green-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold">Safe & Hygienic</p>
                  <p className="text-[10px] text-white/50">ISO Certified Kitchen</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl shadow-2xl z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                  <Clock className="text-gold w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold">Fast Delivery</p>
                  <p className="text-[10px] text-white/50">Under 15 Mins</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
