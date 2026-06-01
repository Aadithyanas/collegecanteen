'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, ChevronDown, Check } from 'lucide-react';
import { foodItems, FoodItem } from '@/data/foodItems';
import FoodCard from '@/components/menu/FoodCard';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const categories: FoodItem['category'][] = ['Meals', 'Snacks', 'Drinks', 'Desserts', 'Combos'];

const MenuPageContent = () => {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') as FoodItem['category'] | null;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FoodItem['category'] | 'All'>(initialCategory || 'All');
  const [vegOnly, setVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'priceLow' | 'priceHigh' | 'rating'>('popular');
  const [isSortOpen, setIsSortOpen] = useState(false);

  const filteredItems = useMemo(() => {
    let items = foodItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesVeg = !vegOnly || item.isVeg;
      return matchesSearch && matchesCategory && matchesVeg;
    });

    switch (sortBy) {
      case 'priceLow': items.sort((a, b) => a.price - b.price); break;
      case 'priceHigh': items.sort((a, b) => b.price - a.price); break;
      case 'rating': items.sort((a, b) => b.rating - a.rating); break;
      case 'popular': items.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0)); break;
    }

    return items;
  }, [searchQuery, selectedCategory, vegOnly, sortBy]);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header & Search */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">
            Our <span className="text-gold">Selection</span>
          </h1>
          
          <div className="flex flex-col lg:row items-center gap-6">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search for your favorite bites..." 
                className="input-field pl-12 py-4 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-4 w-full lg:w-auto">
              {/* Veg Toggle */}
              <button 
                onClick={() => setVegOnly(!vegOnly)}
                className={cn(
                  "flex items-center gap-2 px-6 py-4 rounded-xl border transition-all duration-300 whitespace-nowrap",
                  vegOnly ? "bg-green-500/10 border-green-500 text-green-500" : "bg-white/5 border-white/10 text-white/50"
                )}
              >
                <div className={cn("w-4 h-4 rounded-full border flex items-center justify-center", vegOnly ? "border-green-500 bg-green-500" : "border-white/30")}>
                  {vegOnly && <Check className="w-3 h-3 text-black" />}
                </div>
                Veg Only
              </button>

              {/* Sort Dropdown */}
              <div className="relative w-full lg:w-48">
                <button 
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="w-full flex items-center justify-between px-6 py-4 glass rounded-xl border border-white/10 hover:border-gold/50 transition-all"
                >
                  <span className="text-sm font-medium">Sort By</span>
                  <ChevronDown className={cn("w-4 h-4 transition-transform", isSortOpen && "rotate-180")} />
                </button>
                
                <AnimatePresence>
                  {isSortOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 w-full lg:w-56 glass-dark border border-white/10 rounded-2xl p-2 z-30 shadow-2xl"
                    >
                      {[
                        { id: 'popular', label: 'Popular' },
                        { id: 'priceLow', label: 'Price: Low to High' },
                        { id: 'priceHigh', label: 'Price: High to Low' },
                        { id: 'rating', label: 'Top Rated' }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setSortBy(opt.id as any);
                            setIsSortOpen(false);
                          }}
                          className={cn(
                            "w-full text-left px-4 py-3 rounded-xl text-sm transition-colors",
                            sortBy === opt.id ? "bg-gold text-black font-bold" : "hover:bg-white/5"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-4 overflow-x-auto pb-4 mb-12 no-scrollbar">
          <button
            onClick={() => setSelectedCategory('All')}
            className={cn(
              "px-8 py-3 rounded-full text-sm font-bold transition-all whitespace-nowrap border",
              selectedCategory === 'All' ? "bg-gold border-gold text-black" : "bg-white/5 border-white/10 hover:border-white/30"
            )}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-8 py-3 rounded-full text-sm font-bold transition-all whitespace-nowrap border",
                selectedCategory === cat ? "bg-gold border-gold text-black" : "bg-white/5 border-white/10 hover:border-white/30"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <FoodCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="py-24 text-center">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <SlidersHorizontal className="w-10 h-10 text-white/20" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No items found</h3>
            <p className="text-white/40">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center">Loading selection...</div>}>
      <MenuPageContent />
    </Suspense>
  );
}
