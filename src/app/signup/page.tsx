'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signup } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signup(name, email);
    router.push('/');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex flex-1 relative items-center justify-center bg-[#0a0a0a] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-20 grayscale"
            alt="Cafeteria"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-lg p-12">
          <Link href="/" className="flex items-center gap-2 mb-12">
            <div className="w-10 h-10 gold-gradient rounded-xl flex items-center justify-center">
              <span className="text-black font-bold text-xl">C</span>
            </div>
            <span className="text-2xl font-bold tracking-tighter">
              Campus<span className="text-gold">Bite</span>
            </span>
          </Link>
          
          <h2 className="text-5xl font-black mb-12 leading-tight">
            Join the <span className="text-gold italic">Elite</span> Community of Foodies.
          </h2>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                <Zap className="w-7 h-7 text-gold" />
              </div>
              <div>
                <h4 className="text-xl font-bold">Instant Access</h4>
                <p className="text-white/40">Skip the queue with our digital-first ordering system.</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                <ShieldCheck className="w-7 h-7 text-gold" />
              </div>
              <div>
                <h4 className="text-xl font-bold">Exclusive Deals</h4>
                <p className="text-white/40">Unlock student-only discounts and loyalty rewards.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-6 md:px-24 py-12 relative">
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full mx-auto"
        >
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Create <span className="text-gold">Account</span></h1>
            <p className="text-white/50">Start your journey towards a better campus dining experience.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-white/40 ml-1 uppercase tracking-widest">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe" 
                  className="input-field pl-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-white/40 ml-1 uppercase tracking-widest">College Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@college.edu" 
                  className="input-field pl-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-white/40 ml-1 uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="input-field pl-12"
                />
              </div>
            </div>

            <div className="text-xs text-white/30 px-2 leading-relaxed">
              By signing up, you agree to our <a href="#" className="text-gold">Terms of Service</a> and <a href="#" className="text-gold">Privacy Policy</a>.
            </div>

            <button type="submit" className="btn-gold w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 mt-8">
              Create Account
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="text-center mt-12 text-white/40">
            Already have an account? <Link href="/login" className="text-gold font-bold hover:underline">Login</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SignupPage;
