import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Star, User, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 gold-gradient rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-sm">C</span>
            </div>
            <span className="text-xl font-bold tracking-tighter">
              Campus<span className="text-gold">Bite</span>
            </span>
          </Link>
          <p className="text-white/50 text-sm leading-relaxed">
            Revolutionizing the college dining experience with premium quality, convenience, and a touch of gold.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold/20 hover:text-gold transition-all">
              <Star className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold/20 hover:text-gold transition-all">
              <Globe className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold/20 hover:text-gold transition-all">
              <User className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link href="/menu" className="text-white/50 hover:text-gold text-sm transition-colors">Full Menu</Link></li>
            <li><Link href="/offers" className="text-white/50 hover:text-gold text-sm transition-colors">Special Offers</Link></li>
            <li><Link href="/track" className="text-white/50 hover:text-gold text-sm transition-colors">Track Order</Link></li>
            <li><Link href="/privacy" className="text-white/50 hover:text-gold text-sm transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-bold mb-6">Categories</h4>
          <ul className="space-y-4">
            <li><Link href="/menu?category=Meals" className="text-white/50 hover:text-gold text-sm transition-colors">Full Meals</Link></li>
            <li><Link href="/menu?category=Snacks" className="text-white/50 hover:text-gold text-sm transition-colors">Quick Snacks</Link></li>
            <li><Link href="/menu?category=Drinks" className="text-white/50 hover:text-gold text-sm transition-colors">Cold Drinks</Link></li>
            <li><Link href="/menu?category=Desserts" className="text-white/50 hover:text-gold text-sm transition-colors">Sweet Treats</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-white/50 text-sm">
              <MapPin className="w-4 h-4 text-gold" />
              Main Block, Campus Ground
            </li>
            <li className="flex items-center gap-3 text-white/50 text-sm">
              <Phone className="w-4 h-4 text-gold" />
              +91 98765 43210
            </li>
            <li className="flex items-center gap-3 text-white/50 text-sm">
              <Mail className="w-4 h-4 text-gold" />
              support@campusbite.com
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4">
        <p className="text-white/30 text-xs">
          © 2026 CampusBite. All rights reserved. Built with ❤️ for students.
        </p>
        <div className="flex items-center gap-6">
          <Link href="/terms" className="text-white/30 text-xs hover:text-white transition-colors">Terms</Link>
          <Link href="/cookies" className="text-white/30 text-xs hover:text-white transition-colors">Cookies</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
