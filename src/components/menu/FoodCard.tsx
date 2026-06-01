'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star, Plus, Heart } from 'lucide-react';
import { FoodItem } from '@/data/foodItems';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { cn } from '@/lib/utils';

interface FoodCardProps {
  item: FoodItem;
}

const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  return (
    <div className="group relative glass rounded-[2.5rem] p-4 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2">
      {/* Popular Badge */}
      {item.popular && (
        <div className="absolute top-6 left-6 z-10 gold-gradient text-black text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
          Popular
        </div>
      )}

      {/* Wishlist Button */}
      <button className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white/50 hover:text-red-500 transition-colors">
        <Heart className="w-5 h-5" />
      </button>

      {/* Image Container */}
      <Link href={`/menu/${item.id}`} className="block relative aspect-square rounded-[2rem] overflow-hidden mb-6">
        <Image 
          src={item.image} 
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </Link>

      {/* Content */}
      <div className="px-2">
        <div className="flex items-center justify-between mb-2">
          <span className={cn(
            "text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border",
            item.isVeg ? "text-green-500 border-green-500/30 bg-green-500/5" : "text-red-500 border-red-500/30 bg-red-500/5"
          )}>
            {item.isVeg ? "Veg" : "Non-Veg"}
          </span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-gold text-gold" />
            <span className="text-xs font-bold">{item.rating}</span>
          </div>
        </div>

        <Link href={`/menu/${item.id}`}>
          <h3 className="text-lg font-bold mb-1 group-hover:text-gold transition-colors truncate">{item.name}</h3>
        </Link>
        <p className="text-white/40 text-xs mb-4 line-clamp-2">{item.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-xl font-black text-gold">₹{item.price}</span>
          <button 
            onClick={() => {
              addToCart(item);
              toast(`${item.name} added to cart!`);
            }}
            className="w-12 h-12 rounded-2xl gold-gradient flex items-center justify-center text-black hover:scale-110 active:scale-95 transition-all shadow-lg shadow-gold/20"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
