'use client';

import React from 'react';
import { useOrders } from '@/context/OrderContext';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { ChevronLeft, ShoppingBag, Clock, CheckCircle2, Utensils, Package, Calendar, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const HistoryPage = () => {
  const { orders } = useOrders();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'preparing': return 'text-yellow-500 bg-yellow-500/10';
      case 'ready': return 'text-blue-500 bg-blue-500/10';
      case 'delivered': return 'text-green-500 bg-green-500/10';
      default: return 'text-white bg-white/10';
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-[#050505]">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <button 
              onClick={() => router.back()}
              className="flex items-center gap-2 text-white/50 hover:text-gold mb-6 transition-colors group"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              Go Back
            </button>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter">Your <span className="text-gold italic">Orders</span></h1>
            <p className="text-white/40 mt-2">Track and manage your delicious bookings</p>
          </div>
          
          <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl">
            <ShoppingBag className="text-gold w-5 h-5" />
            <span className="font-bold">{orders.length} Total Orders</span>
          </div>
        </div>

        {!isAuthenticated ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-16 rounded-[4rem] text-center"
          >
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10">
              <User className="w-10 h-10 text-white/20" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Login to view history</h2>
            <p className="text-white/40 mb-8 max-w-sm mx-auto">Please sign in to your account to view your past orders and track current ones.</p>
            <button 
              onClick={() => router.push('/login')}
              className="btn-gold px-10 py-4 rounded-2xl font-bold"
            >
              Go to Login
            </button>
          </motion.div>
        ) : orders.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-16 rounded-[4rem] text-center"
          >
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10">
              <ShoppingBag className="w-10 h-10 text-white/20" />
            </div>
            <h2 className="text-3xl font-bold mb-4">No orders yet!</h2>
            <p className="text-white/40 mb-8 max-w-sm mx-auto">Looks like you haven't ordered anything yet. Head over to the menu to satisfy your cravings.</p>
            <button 
              onClick={() => router.push('/')}
              className="btn-gold px-10 py-4 rounded-2xl font-bold"
            >
              Explore Menu
            </button>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass group overflow-hidden rounded-[3rem] border border-white/5 hover:border-gold/30 transition-all duration-500"
              >
                {/* Order Header */}
                <div className="p-8 border-b border-white/5 flex flex-wrap items-center justify-between gap-6 bg-white/[0.02]">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gold rounded-2xl flex items-center justify-center text-black shadow-lg shadow-gold/20">
                      <Package className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-gold font-bold text-lg">{order.id}</span>
                        <span className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest", getStatusColor(order.status))}>
                          {order.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-white/40 text-sm mt-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(order.date)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-xs text-white/30 uppercase tracking-widest font-bold mb-1">Total Amount</div>
                    <div className="text-3xl font-black text-white">₹{order.total}</div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-white/[0.08] transition-colors">
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                          <Image 
                            src={item.image} 
                            alt={item.name} 
                            fill 
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-bold text-white leading-tight">{item.name}</h4>
                          <p className="text-white/40 text-sm mt-1">
                            {item.quantity} × ₹{item.price}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Footer/Timeline */}
                <div className="px-8 py-6 bg-white/[0.01] flex items-center justify-between border-t border-white/5">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                      <span className="text-white/60 font-medium">Payment via {order.paymentMethod}</span>
                    </div>
                  </div>
                  <button className="text-gold text-sm font-bold flex items-center gap-2 hover:opacity-80 transition-opacity">
                    Need Help?
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;
