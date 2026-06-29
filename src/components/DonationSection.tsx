import React from 'react';
import { Heart, CreditCard, Shield } from 'lucide-react';

export default function DonationSection() {
  return (
    <section id="donate" className="py-24 bg-teal-900 relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2000" alt="Donate Background" className="w-full h-full object-cover opacity-20 mix-blend-overlay" />
      </div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-800 rounded-full mix-blend-overlay opacity-50 transform translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500 rounded-full mix-blend-overlay opacity-20 transform -translate-x-1/2 translate-y-1/2 blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2 text-white">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-800 rounded-full border border-teal-700 mb-8">
              <Heart size={16} className="text-orange-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-teal-100">Make an Impact</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display mb-6">Make a Donation</h2>
            <p className="text-teal-100/90 text-lg leading-relaxed mb-10 max-w-xl">
              Your support and generosity are crucial to the fight against child abuse. Make a donation through our website to help pay for victim care items and services.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-800/50 rounded-full flex items-center justify-center border border-teal-700/50">
                  <Shield size={20} className="text-teal-300" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Secure & Transparent</h4>
                  <p className="text-teal-200/80 text-sm">100% of your donation directly supports our programs.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-800/50 rounded-full flex items-center justify-center border border-teal-700/50">
                  <CreditCard size={20} className="text-teal-300" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Tax-Deductible</h4>
                  <p className="text-teal-200/80 text-sm">We are a registered 501(c)(3) nonprofit organization.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full max-w-md mx-auto lg:mx-0">
            <div className="bg-stone-50 p-8 rounded-[2rem] shadow-2xl border border-stone-200">
              <h3 className="font-display text-2xl text-stone-900 mb-6 text-center">Choose an Amount</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[25, 50, 100, 250].map((amount) => (
                  <button key={amount} className="py-4 rounded-xl border border-stone-200 text-stone-700 font-bold text-lg hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50 transition-all focus:border-orange-500 focus:bg-orange-50 focus:text-orange-600 focus:ring-2 focus:ring-orange-200">
                    ${amount}
                  </button>
                ))}
              </div>
              
              <div className="mb-8">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-500 font-bold">$</span>
                  <input 
                    type="number" 
                    placeholder="Other Amount" 
                    className="w-full bg-white border border-stone-200 rounded-xl py-4 pl-8 pr-4 font-bold text-stone-700 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                  />
                </div>
              </div>
              
              <button className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-md transition-colors uppercase tracking-wider text-sm flex justify-center items-center gap-2">
                Donate Select Amount <Heart size={16} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
