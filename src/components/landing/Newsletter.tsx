'use client';

import React from 'react';

const Newsletter = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto glass p-12 md:p-20 rounded-[4rem] text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gold" />
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Stay in the <span className="text-gold">Loop</span></h2>
        <p className="text-white/50 mb-10 text-lg">Get notified about exclusive daily specials, flash sales, and new menu additions.</p>
        
        <form className="flex flex-col sm:row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Your college email" 
            className="input-field py-4"
          />
          <button className="btn-gold whitespace-nowrap px-8 py-4" type="submit">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
