'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const FloatingCart = () => {
  const { cartCount } = useCart();
  const pathname = usePathname();

  // Hide on cart and checkout pages
  const hideOnPages = ['/cart', '/checkout', '/login', '/signup'];
  if (hideOnPages.includes(pathname) || cartCount === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ scale: 0, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0, opacity: 0, y: 20 }}
        className="fixed bottom-8 right-8 z-40 md:hidden"
      >
        <Link href="/cart" className="relative block">
          <div className="w-16 h-16 gold-gradient rounded-full flex items-center justify-center shadow-2xl shadow-gold/40 border-4 border-black">
            <ShoppingCart className="text-black w-7 h-7" />
            <span className="absolute -top-1 -right-1 bg-white text-black text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-gold">
              {cartCount}
            </span>
          </div>
          {/* Pulse Effect */}
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-gold rounded-full -z-10"
          />
        </Link>
      </motion.div>
    </AnimatePresence>
  );
};

export default FloatingCart;
