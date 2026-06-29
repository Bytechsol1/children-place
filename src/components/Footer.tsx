import React from 'react';
import { Mail, Phone, Printer, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  const links = [
    { name: 'Who We Are', href: '#who-we-are' },
    { name: 'Make a Difference', href: '#how-you-can-help' },
    { name: 'Resources', href: '#resources' },
    { name: 'Make a Donation', href: '#donate' },
    { name: 'What We Do', href: '#what-we-do' },
    { name: 'Upcoming Events', href: '#events' },
    { name: 'Report Child Abuse', href: '#report' },
    { name: 'Careers', href: '#careers' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <footer className="bg-stone-900 text-stone-300 pt-24 pb-8 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          
          <div className="lg:col-span-1 pr-6">
            <a href="#" onClick={(e) => { if (window.location.pathname === '/') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); } else { window.location.href = '/'; } }} className="flex items-center gap-3 mb-8 group cursor-pointer inline-flex">
              <div className="w-12 h-12 bg-teal-800 rounded-full flex items-center justify-center group-hover:bg-teal-700 transition-colors">
                <Heart className="text-stone-50 w-5 h-5 fill-stone-50 group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl leading-none text-white tracking-tight">The Children's</span>
                <span className="font-display text-xl leading-none text-teal-500 tracking-tight">Place</span>
              </div>
            </a>
            <p className="text-sm text-stone-400 font-medium mb-8 leading-relaxed">
              A Place to be Heard, A Place to be Helped. We are dedicated to providing a safe haven for abused and neglected children.
            </p>
            <div className="flex flex-col gap-3 text-sm font-medium">
              <span className="flex items-start gap-3 text-stone-300">
                <MapPin size={18} className="text-teal-600 shrink-0 mt-0.5" /> 
                1021 N. Lucille St.<br />Wasilla, AK 99654
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Contact Details</h4>
            <div className="flex flex-col gap-5 text-sm font-medium">
              <a href="tel:9073575157" className="flex items-center gap-4 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center group-hover:bg-teal-800 transition-colors">
                  <Phone size={16} className="text-teal-500 group-hover:text-white" />
                </div>
                Office: (907) 357-5157
              </a>
              <span className="flex items-center gap-4 cursor-default">
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center">
                  <Printer size={16} className="text-stone-500" />
                </div>
                Fax: (907) 357-5159
              </span>
              <a href="mailto:administrative@tcpak.org" className="flex items-center gap-4 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center group-hover:bg-teal-800 transition-colors">
                  <Mail size={16} className="text-teal-500 group-hover:text-white" />
                </div>
                administrative@tcpak.org
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Helpful Links</h4>
            <div className="flex flex-col gap-3 text-sm font-medium">
              {links.map((link) => (
                <a key={link.name} href={link.href} className="hover:text-teal-400 transition-colors text-stone-400 py-1">
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Emergency</h4>
            <div className="bg-stone-800/40 p-6 rounded-[2rem] border border-stone-800 space-y-6">
               <div>
                  <span className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Office of Children's Services</span>
                  <a href="tel:9073579797" className="text-teal-400 font-bold hover:text-teal-300 block mb-1">(907) 357-9797</a>
                  <a href="tel:18004784444" className="text-teal-400 font-bold hover:text-teal-300 block">1-800-478-4444</a>
               </div>
               <div className="pt-4 border-t border-stone-700/50">
                  <span className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Alaska State Troopers</span>
                  <a href="tel:9077452131" className="text-teal-400 font-bold hover:text-teal-300 block">(907) 745-2131</a>
               </div>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-xs font-bold text-stone-500 uppercase tracking-wider text-center md:text-left">
            <span>© 2026 The Children's Place</span>
            <span className="hidden md:inline text-stone-700">•</span>
            <span>Alaska Children's Alliance</span>
            <span className="hidden md:inline text-stone-700">•</span>
            <span>Accredited Member</span>
          </div>
          <div className="text-xs text-stone-600 font-medium uppercase tracking-wider">
            Website Design & Marketing
          </div>
        </div>
      </div>
    </footer>
  );
}
