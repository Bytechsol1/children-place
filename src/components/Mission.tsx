import React from 'react';
import { ShieldCheck, Stethoscope, HandHeart, Sparkles } from 'lucide-react';

export default function Mission() {
  const services = [
    {
      icon: <ShieldCheck size={32} className="text-teal-600" />,
      title: "Safe Environment",
      desc: "A secure location for law enforcement and CPS to conduct interviews.",
      color: "bg-teal-50",
      borderColor: "border-teal-100"
    },
    {
      icon: <HandHeart size={32} className="text-orange-500" />,
      title: "Emotional Support",
      desc: "Providing crisis intervention and comprehensive support systems for victims.",
      color: "bg-orange-50",
      borderColor: "border-orange-100"
    },
    {
      icon: <Stethoscope size={32} className="text-yellow-600" />,
      title: "Treatment Referral",
      desc: "Connecting children to essential medical and mental health services.",
      color: "bg-yellow-50",
      borderColor: "border-yellow-100"
    }
  ];

  return (
    <section id="what-we-do" className="py-24 bg-stone-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display text-stone-900 mb-6">Consolidating Care for Those Who Need it Most</h2>
          <p className="text-lg text-stone-600 leading-relaxed font-medium">
            The Children’s Place is a Child Advocacy Center (CAC) working hand-in-hand with authorities to ensure a unified, supportive response for abused and neglected children.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {services.map((s, idx) => (
             <a href="#" key={idx} className={`block p-8 rounded-[2rem] ${s.color} border ${s.borderColor} shadow-sm group hover:shadow-xl hover:-translate-y-1 transition-all`}>
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                 {s.icon}
               </div>
               <h3 className="text-2xl font-display text-stone-900 mb-4">{s.title}</h3>
               <p className="text-stone-700 font-medium leading-relaxed">{s.desc}</p>
             </a>
          ))}
        </div>

        {/* Go Blue Banner */}
        <div className="bg-teal-800 rounded-[2.5rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 shadow-xl overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=1200')] bg-cover opacity-10 mix-blend-overlay sepia"></div>
          
          <div className="relative z-10 w-full md:w-1/2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-700/80 text-teal-50 rounded-full font-bold text-xs uppercase tracking-widest mb-8 border border-white/10">
              <Sparkles size={14} className="text-yellow-400" />
              Foster Parent Appreciation Month
            </div>
            <h3 className="text-4xl md:text-5xl font-display text-white mb-6 leading-tight">
              Go Blue for Kids!<br/>Get Your Gear.
            </h3>
            <p className="text-teal-100/90 text-lg mb-8 max-w-md mx-auto md:mx-0 leading-relaxed">
              Get your Limited Edition Hoodie & Tees! Available for a limited time – once they are gone, they are gone!
            </p>
            <button className="bg-orange-500 hover:bg-orange-400 text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg transition-colors">
              Shop The Collection
            </button>
          </div>

          <div className="relative z-10 w-full md:w-[45%] h-64 md:h-80 bg-stone-50/10 backdrop-blur-md rounded-[2rem] border border-white/10 p-6 flex flex-col items-center justify-center shadow-2xl">
            <div className="w-40 h-40 bg-teal-600 rounded-full flex items-center justify-center shadow-inner mb-6 border-4 border-teal-500/50">
               <span className="font-display text-white text-4xl transform -rotate-6">GO BLUE</span>
            </div>
            <p className="text-teal-100 font-bold text-center tracking-widest uppercase text-xs">Limited Edition Gear</p>
          </div>
        </div>
      </div>
    </section>
  );
}
