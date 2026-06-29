import React from 'react';
import { Calendar, MapPin, Clock, ArrowUpRight } from 'lucide-react';

export default function UpcomingEvents() {
  const events = [
    {
      title: "Annual Charity Golf Tournament",
      date: "August 15, 2026",
      time: "8:00 AM - 4:00 PM",
      location: "Palmer Golf Course",
      image: "https://images.unsplash.com/photo-1587329310686-91414b8e3cb7?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Community Outreach Night",
      date: "September 10, 2026",
      time: "5:30 PM - 8:00 PM",
      location: "Wasilla Community Center",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Foster Parent Info Session",
      date: "October 5, 2026",
      time: "6:00 PM - 7:30 PM",
      location: "Virtual & In-Person",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section id="events" className="py-24 bg-stone-100 border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="font-bold tracking-widest uppercase text-teal-700 text-xs mb-4 block">Get Involved</span>
          <h2 className="text-4xl md:text-5xl font-display text-stone-900 mb-6">Upcoming Events</h2>
          <p className="text-stone-600 font-medium text-lg max-w-2xl mx-auto">
            All funds raised go towards helping victims receive the care and resources they need to start the healing journey.
          </p>
          <div className="w-16 h-1 bg-orange-500 mx-auto mt-8 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, idx) => (
            <a href="#" key={idx} className="bg-white rounded-[2rem] shadow-sm border border-stone-100 group hover:-translate-y-2 hover:shadow-xl transition-all overflow-hidden flex flex-col">
              <div className="w-full h-48 bg-stone-200 overflow-hidden relative">
                 <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center border border-white/50 shadow-sm z-10">
                   <Calendar className="text-teal-600" size={20} />
                 </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-display text-stone-900 mb-4 pr-4">{event.title}</h3>
                <div className="space-y-3 mb-8 flex-grow">
                  <div className="flex items-center gap-3 text-stone-600">
                    <Calendar size={16} className="text-orange-500" />
                    <span className="font-medium text-sm">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-stone-600">
                    <Clock size={16} className="text-orange-500" />
                    <span className="font-medium text-sm">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-stone-600">
                    <MapPin size={16} className="text-orange-500" />
                    <span className="font-medium text-sm">{event.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-teal-700 font-bold uppercase tracking-wider text-xs group-hover:text-teal-900 transition-colors">
                  Learn More <ArrowUpRight size={16} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
