'use client';

import React, { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { foodItems } from '@/data/foodItems';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, Minus, Plus, ShoppingBag, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import FoodCard from '@/components/menu/FoodCard';
import Link from 'next/link';

const ProductDetails = () => {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const item = useMemo(() => foodItems.find(i => i.id === id), [id]);
  
  const relatedItems = useMemo(() => {
    if (!item) return [];
    return foodItems
      .filter(i => i.category === item.category && i.id !== item.id)
      .slice(0, 4);
  }, [item]);

  if (!item) {
    return (
      <div className="pt-32 text-center min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Item Not Found</h1>
        <button onClick={() => router.push('/menu')} className="btn-gold">Back to Menu</button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-white/50 hover:text-gold mb-12 transition-colors group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Menu
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden glass p-4">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover rounded-[2.5rem]"
              />
            </div>
            {item.popular && (
              <div className="absolute top-8 left-8 gold-gradient text-black font-black px-4 py-2 rounded-2xl shadow-xl">
                Bestseller
              </div>
            )}
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase border ${item.isVeg ? 'text-green-500 border-green-500/20 bg-green-500/5' : 'text-red-500 border-red-500/20 bg-red-500/5'}`}>
                {item.isVeg ? '100% Veg' : 'Non-Veg'}
              </span>
              <div className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                <Star className="w-4 h-4 fill-gold text-gold" />
                <span className="text-sm font-bold">{item.rating}</span>
                <span className="text-white/40 text-xs ml-1">(120+ Reviews)</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter">{item.name}</h1>
            <p className="text-xl text-white/60 mb-10 leading-relaxed">{item.description}</p>
            
            <div className="flex items-center gap-8 mb-12">
              <div className="flex flex-col">
                <span className="text-sm text-white/40 uppercase tracking-widest mb-1">Price</span>
                <span className="text-4xl font-black text-gold">₹{item.price}</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-sm text-white/40 uppercase tracking-widest mb-1">Quantity</span>
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-2 rounded-2xl">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-10 h-10 rounded-xl hover:bg-white/10 flex items-center justify-center transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="text-xl font-bold w-6 text-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-10 h-10 rounded-xl hover:bg-white/10 flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:row gap-4 mb-12">
              <button 
                onClick={() => {
                  for(let i=0; i<quantity; i++) addToCart(item);
                  toast(`${quantity}x ${item.name} added to cart!`);
                  setQuantity(1);
                }}
                className="btn-gold flex-1 py-5 rounded-[2rem] text-xl font-bold flex items-center justify-center gap-3"
              >
                <ShoppingBag className="w-6 h-6" />
                Add to Cart
              </button>
              <button className="flex-1 py-5 rounded-[2rem] border border-white/10 hover:bg-white/5 text-xl font-bold transition-all">
                Quick Order
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center gap-2 p-4 glass rounded-3xl text-center">
                <ShieldCheck className="w-6 h-6 text-gold" />
                <span className="text-[10px] uppercase font-bold text-white/40">Hygienic</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 glass rounded-3xl text-center">
                <Truck className="w-6 h-6 text-gold" />
                <span className="text-[10px] uppercase font-bold text-white/40">Free Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 glass rounded-3xl text-center">
                <RefreshCw className="w-6 h-6 text-gold" />
                <span className="text-[10px] uppercase font-bold text-white/40">Easy Return</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dummy Reviews Section */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold mb-12">Student Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div key={i} className="glass p-8 rounded-3xl border border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center font-bold text-gold">
                      S{i}
                    </div>
                    <div>
                      <p className="font-bold">Student {i}</p>
                      <p className="text-[10px] text-white/30 tracking-widest uppercase">Verified Purchase</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className={`w-3 h-3 ${j < 4 ? 'fill-gold text-gold' : 'text-white/10'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-white/60 leading-relaxed italic">"The quality of the ingredients is top-notch. It's rare to find such high-quality food at student prices. Highly recommended!"</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Items */}
        {relatedItems.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold">You Might Also <span className="text-gold">Like</span></h2>
              <Link href="/menu" className="text-gold font-bold hover:underline">View All</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedItems.map(ri => (
                <FoodCard key={ri.id} item={ri} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
