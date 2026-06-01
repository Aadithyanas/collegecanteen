'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { foodItems } from '@/data/foodItems';
import FoodCard from '@/components/menu/FoodCard';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const FeaturedItems = () => {
  const featured = foodItems.filter(item => item.popular).slice(0, 4);

  return (
    <section className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:row items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Chef's <span className="text-gold">Recommendations</span></h2>
            <p className="text-white/50 max-w-md">Our most popular and highly rated dishes handpicked for you.</p>
          </div>
          <Link href="/menu" className="flex items-center gap-2 text-gold font-bold hover:gap-3 transition-all">
            See Everything <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <FoodCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedItems;
