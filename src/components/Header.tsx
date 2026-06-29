import React, { useState } from 'react';
import { Menu, X, Phone, Heart } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = ['Who We Are', 'How You Can Help', 'Events', 'Resources', 'Careers', 'Contact'];

  return (
    <header className="sticky top-0 z-50 bg-stone-50/90 backdrop-blur-md shadow-sm border-b border-stone-200">
      <div className="bg-teal-800 text-white py-2 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm font-semibold max-sm:gap-2">
          <div className="flex items-center gap-2">
            <Phone size={16} className="text-teal-200" />
            <span>Call us today: <a href="tel:9073575157" className="hover:text-orange-300 transition-colors">(907) 357-5157</a></span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#report" className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-1.5 rounded-full transition-colors font-bold uppercase tracking-wide text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              Report Child Abuse
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <a href="#" onClick={(e) => { if (window.location.pathname === '/') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); } else { window.location.href = '/'; } }} className="flex items-center gap-3 group cursor-pointer">
            <div className="w-12 h-12 bg-teal-700 rounded-full flex items-center justify-center shadow-md group-hover:bg-teal-600 transition-colors">
              <Heart className="text-stone-50 w-6 h-6 fill-stone-50 group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl leading-none text-stone-800 tracking-tight">The Children's</span>
              <span className="font-display text-2xl leading-none text-teal-700 tracking-tight">Place</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm font-bold text-stone-600 hover:text-teal-700 transition-colors uppercase tracking-wide">
                {link}
              </a>
            ))}
            <a href="#donate" className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-2.5 rounded-full font-bold shadow-sm hover:shadow transition-all uppercase text-sm tracking-wide">
              Donate Now
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-stone-600 hover:bg-stone-200 rounded-full"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-stone-50 border-b border-stone-200 shadow-xl overflow-hidden flex flex-col">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              className="px-6 py-4 border-b border-stone-200 text-stone-700 font-bold hover:bg-teal-50 transition-colors uppercase tracking-wide text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <div className="p-6 bg-stone-100">
            <a 
              href="#donate" 
              className="block w-full text-center bg-orange-500 text-white px-6 py-3 rounded-full font-bold shadow-sm uppercase tracking-wide text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              Donate Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
