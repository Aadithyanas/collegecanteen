'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Utensils, Sandwich, Beer, Cake, Box } from 'lucide-react';

const categories = [
  { name: 'Meals', icon: Utensils, count: '12 Items', color: 'bg-blue-500/20' },
  { name: 'Snacks', icon: Sandwich, count: '8 Items', color: 'bg-orange-500/20' },
  { name: 'Drinks', icon: Beer, count: '6 Items', color: 'bg-cyan-500/20' },
  { name: 'Desserts', icon: Cake, count: '5 Items', color: 'bg-pink-500/20' },
  { name: 'Combos', icon: Box, count: '4 Items', color: 'bg-purple-500/20' },
];

const Categories = () => {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:row items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Categories</h2>
            <p className="text-white/50 max-w-md">Browse through our wide variety of dishes curated for every student's taste.</p>
          </div>
          <Link href="/menu" className="text-gold font-semibold hover:underline flex items-center gap-2">
            View All Menu
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Link 
                href={`/menu?category=${cat.name}`}
                className="group block p-8 rounded-3xl glass hover:bg-white/10 transition-all duration-500 text-center relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 ${cat.color} blur-3xl opacity-50 group-hover:opacity-100 transition-opacity`} />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:gold-gradient group-hover:text-black transition-all duration-500">
                    <cat.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{cat.name}</h3>
                  <p className="text-sm text-white/40">{cat.count}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
