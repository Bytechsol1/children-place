import React from 'react';
import { HeartHandshake } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-teal-50 overflow-hidden border-b border-teal-100">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1594608661623-aa0bd3a69d98?auto=format&fit=crop&q=80&w=2000" 
          alt="Children playing" 
          className="w-full h-full object-cover object-center opacity-15 sepia-[.2]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-50 via-teal-50/90 to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-800 font-bold text-xs uppercase tracking-widest mb-8 border border-orange-200">
            <HeartHandshake size={16} />
            Child Advocacy Center
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-display text-stone-900 leading-[1.05] mb-6">
            A Place to be <span className="text-teal-700 italic">Heard</span>,<br />
            A Place to be <span className="text-orange-600 italic">Helped</span>.
          </h1>
          <p className="text-lg md:text-xl text-stone-700 font-medium mb-10 max-w-lg leading-relaxed mix-blend-multiply">
            We specialize in assessments, advocacy, and therapy services for abused and neglected children in Wasilla, AK.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#report" className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold text-sm uppercase tracking-wider text-center shadow transition-all">
              Report Abuse
            </a>
            <a href="#what-we-do" className="px-8 py-4 bg-stone-50/80 backdrop-blur hover:bg-white text-teal-800 border border-teal-200/60 rounded-full font-bold text-sm uppercase tracking-wider text-center shadow-sm transition-all">
              Learn What We Do
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
