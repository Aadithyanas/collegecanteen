'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Star, Quote } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy login: use part of email as name
    const name = email.split('@')[0];
    login(name || 'Student', email);
    router.push('/');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex flex-1 relative items-center justify-center bg-[#0a0a0a] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-20 grayscale"
            alt="Food background"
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
          
          <h2 className="text-5xl font-black mb-8 leading-tight">
            The Golden Standard of <span className="text-gold italic">Campus Dining.</span>
          </h2>
          
          <div className="glass p-8 rounded-[2.5rem] relative">
            <Quote className="absolute top-6 right-6 w-10 h-10 text-gold/10" />
            <p className="text-lg text-white/60 mb-6 italic">
              "Never thought campus food could be this premium. It's my daily go-to for quality meals."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center font-bold text-gold">AJ</div>
              <div>
                <p className="font-bold">Arjun Jaiswal</p>
                <p className="text-xs text-white/40">President, Food Committee</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-6 md:px-24 py-12 relative">
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full mx-auto"
        >
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Welcome <span className="text-gold">Back</span></h1>
            <p className="text-white/50">Enter your credentials to access your CampusBite account.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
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

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="hidden" />
                <div className="w-5 h-5 rounded border border-white/10 group-hover:border-gold transition-colors flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-sm bg-gold opacity-0 group-active:opacity-100 transition-opacity" />
                </div>
                <span className="text-white/40">Remember me</span>
              </label>
              <a href="#" className="text-gold hover:underline">Forgot password?</a>
            </div>

            <button type="submit" className="btn-gold w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 mt-8">
              Login to Account
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="text-center mt-12 text-white/40">
            Don't have an account? <Link href="/signup" className="text-gold font-bold hover:underline">Sign Up</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
