import React from 'react';
import { HeartHandshake, CalendarHeart, Gift, Users } from 'lucide-react';

export default function HowToHelp() {
  const actions = [
    {
      icon: <CalendarHeart size={28} className="text-orange-600" />,
      title: "Attend an Event",
      desc: "Join our upcoming events to have fun for a good cause! Proceeds benefit TCP.",
      action: "View Events",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600"
    },
    {
      icon: <HeartHandshake size={28} className="text-teal-600" />,
      title: "Sponsor an Event",
      desc: "Help a victim find healing by becoming a corporate sponsor today.",
      action: "Become a Sponsor",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600"
    },
    {
      icon: <Gift size={28} className="text-yellow-500" />,
      title: "Make a Donation",
      desc: "Help pay for victim care items and services crucial to fighting child abuse.",
      action: "Donate Now",
      image: "https://picsum.photos/seed/donation/600/400"
    },
    {
      icon: <Users size={28} className="text-stone-700" />,
      title: "Become a Volunteer",
      desc: "With your help, we can create a safe place for abused children to be heard.",
      action: "Join Us",
      image: "https://picsum.photos/seed/volunteer/600/400"
    }
  ];

  return (
    <section id="how-you-can-help" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="font-bold tracking-widest uppercase text-orange-600 text-xs mb-4 block">Take Action</span>
          <h2 className="text-4xl md:text-5xl font-display text-stone-900">How You Can Help</h2>
          <div className="w-16 h-1 bg-teal-600 mx-auto mt-8 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {actions.map((act, i) => (
            <a href="#" key={i} className="bg-stone-50 rounded-[2rem] border border-stone-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all overflow-hidden">
              <div className="w-full h-40 bg-stone-200 overflow-hidden relative">
                <img src={act.image} alt={act.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-8 flex flex-col items-center flex-grow w-full">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-stone-100 -mt-16 relative z-10 group-hover:-translate-y-1 transition-transform">
                  {act.icon}
                </div>
                <h3 className="text-2xl font-display text-stone-900 mb-4">{act.title}</h3>
                <p className="text-stone-600 font-medium leading-relaxed mb-8 flex-grow">{act.desc}</p>
                <div className="w-full py-3.5 bg-white border border-stone-200 text-stone-800 font-bold uppercase tracking-wider text-xs rounded-full group-hover:border-teal-600 group-hover:text-teal-700 transition-colors shadow-sm">
                  {act.action}
                </div>
              </div>
            </a>
          ))}
        </div>

        <a href="#" className="mt-20 bg-stone-900 rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-xl block group hover:shadow-2xl transition-all hover:-translate-y-1">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-20 mix-blend-overlay group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-stone-800 rounded-full mix-blend-screen opacity-50 transform translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-900 rounded-full mix-blend-screen opacity-30 transform -translate-x-1/2 translate-y-1/2 blur-2xl"></div>
          <div className="relative z-10">
            <span className="text-teal-400 font-bold uppercase tracking-widest text-xs mb-6 block">Save the Date</span>
            <h3 className="text-4xl md:text-5xl font-display text-white mb-6">2027 Gala</h3>
            <p className="text-stone-300 font-medium text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Join us for our biggest fundraising event of the year. All funds raised go towards helping victims receive the care and resources they need to start the healing journey.
            </p>
            <span className="inline-block px-10 py-4 bg-teal-600 text-white font-bold uppercase tracking-wider text-sm rounded-full group-hover:bg-teal-500 transition-colors">
              More Information
            </span>
          </div>
        </a>

      </div>
    </section>
  );
}
