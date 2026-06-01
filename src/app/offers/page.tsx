'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Percent, Zap, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const offers = [
  {
    title: "First Order Discount",
    code: "FRESHER50",
    description: "Get 50% flat off on your first order above ₹200.",
    icon: Gift,
    color: "from-gold to-yellow-600",
    expiry: "Valid for new users"
  },
  {
    title: "Exam Week Special",
    code: "STUDYFUEL",
    description: "Buy 1 Cold Coffee and get 1 Sandwich at ₹20 only.",
    icon: Zap,
    color: "from-blue-600 to-cyan-500",
    expiry: "Ends in 3 days"
  },
  {
    title: "Lunch Combo Deal",
    code: "LUNCH100",
    description: "Flat ₹100 off on all meal combos above ₹400.",
    icon: Percent,
    color: "from-purple-600 to-pink-500",
    expiry: "Daily 12 PM - 3 PM"
  },
  {
    title: "Night Owl Offer",
    code: "MIDNIGHT",
    description: "20% off on all snacks after 10 PM for the hostelers.",
    icon: Clock,
    color: "from-orange-600 to-red-500",
    expiry: "Daily 10 PM - 2 AM"
  }
];

const OffersPage = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">Exclusive <span className="text-gold italic">Offers</span></h1>
          <p className="text-white/50 max-w-2xl mx-auto">Grab the best deals on your favorite meals and save big on every bite.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer, idx) => (
            <motion.div
              key={offer.code}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${offer.color} blur-3xl opacity-5 group-hover:opacity-10 transition-opacity rounded-[3rem]`} />
              <div className="glass p-10 rounded-[3rem] border border-white/5 relative overflow-hidden h-full flex flex-col">
                <div className="flex items-start justify-between mb-8">
                  <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-gold border border-white/10 group-hover:gold-gradient group-hover:text-black transition-all duration-500`}>
                    <offer.icon className="w-8 h-8" />
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 block mb-1">Coupon Code</span>
                    <span className="text-2xl font-black text-gold">{offer.code}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4">{offer.title}</h3>
                <p className="text-white/50 mb-8 flex-1">{offer.description}</p>
                
                <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/5">
                  <span className="text-xs font-medium text-white/30 italic">{offer.expiry}</span>
                  <Link href="/menu" className="btn-gold py-2 px-6 rounded-xl text-xs font-bold flex items-center gap-2 group/btn">
                    Claim Now
                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Promo Image Section */}
        <div className="mt-24 glass p-12 rounded-[4rem] flex flex-col md:row items-center gap-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-[100px] -mr-48 -mt-48" />
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Refer a <span className="text-gold">Friend</span></h2>
            <p className="text-white/50 mb-8 text-lg">Invite your classmates to CampusBite and both of you get ₹100 in your wallet instantly after their first order!</p>
            <button className="btn-gold px-8 py-4 rounded-2xl">Invite Classmates</button>
          </div>
          <div className="flex-1 w-full max-w-md">
            <img 
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop" 
              alt="Friends" 
              className="rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OffersPage;
