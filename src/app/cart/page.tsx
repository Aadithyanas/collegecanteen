'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Trash2, Minus, Plus, ArrowRight, ChevronLeft, CreditCard } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const router = useRouter();

  const deliveryCharge = cartTotal > 500 ? 0 : 40;
  const totalAmount = cartTotal + deliveryCharge;

  if (cartCount === 0) {
    return (
      <div className="pt-40 pb-24 px-6 min-h-screen flex flex-col items-center justify-center text-center">
        <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mb-8 relative">
          <ShoppingBag className="w-16 h-16 text-white/20" />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-gold/10 rounded-full blur-2xl" 
          />
        </div>
        <h1 className="text-4xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-white/40 mb-12 max-w-md">Looks like you haven't added anything to your cart yet. Head back to the menu to explore our delicious selection.</p>
        <Link href="/menu" className="btn-gold px-12 py-4 rounded-2xl font-bold">
          Start Ordering
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter">Your <span className="text-gold italic">Cart</span></h1>
          <button 
            onClick={() => router.push('/menu')}
            className="flex items-center gap-2 text-white/50 hover:text-gold transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Continue Shopping
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass p-6 rounded-[2.5rem] flex flex-col sm:row items-center gap-8 relative group"
                >
                  {/* Item Image */}
                  <div className="w-32 h-32 rounded-3xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Item Info */}
                  <div className="flex-1 text-center sm:text-left">
                    <div className="flex flex-col sm:row sm:items-center justify-between mb-2">
                      <h3 className="text-xl font-bold">{item.name}</h3>
                      <span className="text-xl font-black text-gold">₹{item.price * item.quantity}</span>
                    </div>
                    <p className="text-white/40 text-sm mb-6 uppercase tracking-widest">{item.category}</p>
                    
                    <div className="flex flex-col sm:row items-center gap-6">
                      <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-1.5 rounded-2xl">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-10 h-10 rounded-xl hover:bg-white/10 flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-lg font-bold w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-10 h-10 rounded-xl hover:bg-white/10 flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500/50 hover:text-red-500 flex items-center gap-2 text-sm transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="glass p-10 rounded-[3rem] sticky top-32 border border-white/10 bg-white/[0.03]">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                Order Summary
                <span className="w-6 h-6 bg-gold/10 text-gold text-xs rounded-full flex items-center justify-center">{cartCount}</span>
              </h2>

              <div className="space-y-6 mb-10 pb-10 border-b border-white/5">
                <div className="flex justify-between items-center text-white/60">
                  <span>Subtotal</span>
                  <span className="font-bold text-white">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between items-center text-white/60">
                  <span>Delivery Charge</span>
                  <span className={cn("font-bold", deliveryCharge === 0 ? "text-green-500" : "text-white")}>
                    {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                  </span>
                </div>
                {deliveryCharge > 0 && (
                  <p className="text-[10px] text-white/30 italic">Add ₹{500 - cartTotal} more for FREE delivery!</p>
                )}
                <div className="flex justify-between items-center text-white/60">
                  <span>Service Fee</span>
                  <span className="font-bold text-white">₹0</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-12">
                <span className="text-lg font-medium">Total Amount</span>
                <span className="text-3xl font-black text-gold">₹{totalAmount}</span>
              </div>

              <button 
                onClick={() => router.push('/checkout')}
                className="btn-gold w-full py-5 rounded-[2rem] text-xl font-bold flex items-center justify-center gap-3 group"
              >
                Proceed to Checkout
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="mt-8 flex items-center justify-center gap-4 grayscale opacity-30">
                <CreditCard className="w-6 h-6" />
                <span className="text-[10px] uppercase font-bold tracking-[0.2em]">Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
