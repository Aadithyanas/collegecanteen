'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useOrders } from '@/context/OrderContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, CreditCard, Smartphone, Banknote, ShieldCheck, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

const CheckoutPage = () => {
  const { cart, cartTotal, cartCount, clearCart } = useCart();
  const { user } = useAuth();
  const { addOrder } = useOrders();
  const router = useRouter();

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [lastOrder, setLastOrder] = useState<any>(null);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment delay
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Save order to history
      const order = addOrder({
        items: cart,
        total: totalAmount,
        paymentMethod: paymentMethod === 'upi' ? 'UPI' : paymentMethod === 'card' ? 'Card' : 'Cash'
      });
      
      setLastOrder(order);
      clearCart();
    }, 3000);
  };

  const deliveryCharge = cartTotal > 500 ? 0 : 40;
  const totalAmount = cartTotal + deliveryCharge;

  if (isSuccess) {
    return (
      <div className="pt-32 pb-24 px-6 min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full glass p-12 rounded-[4rem] text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-2 gold-gradient" />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 10, stiffness: 100, delay: 0.2 }}
            className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-green-500/20"
          >
            <CheckCircle2 className="w-12 h-12 text-black" />
          </motion.div>
          <h1 className="text-4xl font-bold mb-4">Order Successful!</h1>
          <p className="text-white/60 mb-12 text-lg">Your delicious meal is being prepared and will be delivered to your block within 15 minutes.</p>
          
          <div className="glass-dark p-6 rounded-3xl mb-12 text-left space-y-4">
            <div className="flex justify-between">
              <span className="text-white/40">Order ID:</span>
              <span className="font-mono text-gold">{lastOrder?.id || '#CB-928347'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Amount Paid:</span>
              <span className="font-bold">₹{totalAmount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Estimated Delivery:</span>
              <span className="font-bold text-green-500">1:45 PM (Today)</span>
            </div>
          </div>

          <button 
            onClick={() => router.push('/')}
            className="btn-gold w-full py-5 rounded-[2rem] text-xl font-bold"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-white/50 hover:text-gold mb-12 transition-colors group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Review Cart
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-8">Secure <span className="text-gold italic">Checkout</span></h1>

            {/* Delivery Info */}
            <section className="glass p-10 rounded-[3rem]">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-4">
                <span className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center text-gold border border-white/10">1</span>
                Delivery Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/40 ml-1">Full Name</label>
                  <input type="text" defaultValue={user?.name || ''} className="input-field" placeholder="Student Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/40 ml-1">Block / Room No.</label>
                  <input type="text" className="input-field" placeholder="e.g. Block C, Room 402" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-white/40 ml-1">Phone Number</label>
                  <input type="text" className="input-field" placeholder="+91 XXXX-XXXXXX" />
                </div>
              </div>
            </section>

            {/* Payment Methods */}
            <section className="glass p-10 rounded-[3rem]">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-4">
                <span className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center text-gold border border-white/10">2</span>
                Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: 'upi', label: 'UPI / PhonePe', icon: Smartphone },
                  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                  { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id as any)}
                    className={cn(
                      "flex flex-col items-center gap-4 p-8 rounded-[2.5rem] border transition-all duration-300",
                      paymentMethod === method.id 
                        ? "bg-gold border-gold text-black shadow-xl shadow-gold/20" 
                        : "bg-white/5 border-white/10 hover:border-white/30 text-white/60"
                    )}
                  >
                    <method.icon className={cn("w-8 h-8", paymentMethod === method.id ? "text-black" : "text-gold")} />
                    <span className="text-sm font-bold">{method.label}</span>
                  </button>
                ))}
              </div>
              
              {paymentMethod === 'upi' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 space-y-4"
                >
                  <input type="text" className="input-field" placeholder="Enter UPI ID (e.g. student@okaxis)" />
                  <p className="text-[10px] text-white/30 px-2 uppercase tracking-widest font-bold">Safe & encrypted payments only</p>
                </motion.div>
              )}
            </section>
          </div>

          {/* Payment Summary */}
          <div className="lg:col-span-1">
            <div className="glass p-10 rounded-[3rem] sticky top-32 border border-white/10 bg-white/[0.03]">
              <h2 className="text-2xl font-bold mb-8">Final Summary</h2>

              <div className="space-y-6 mb-12">
                <div className="flex justify-between items-center text-white/60">
                  <span>Cart Items ({cartCount})</span>
                  <span className="font-bold text-white">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between items-center text-white/60">
                  <span>Delivery</span>
                  <span className={cn("font-bold", deliveryCharge === 0 ? "text-green-500" : "text-white")}>
                    {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                  </span>
                </div>
                <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                  <span className="text-lg font-medium">Grand Total</span>
                  <span className="text-3xl font-black text-gold">₹{totalAmount}</span>
                </div>
              </div>

              <button 
                onClick={handlePayment}
                disabled={isProcessing}
                className="btn-gold w-full py-5 rounded-[2rem] text-xl font-bold flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Pay ₹{totalAmount}
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              <div className="mt-8 flex items-center justify-center gap-3 text-white/30 text-xs">
                <ShieldCheck className="w-4 h-4" />
                100% Secure Transaction
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
