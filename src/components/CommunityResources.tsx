import React from 'react';
import { BookOpen, Users, PhoneCall, HeartHandshake } from 'lucide-react';

export default function CommunityResources() {
  const resources = [
    {
      icon: <Users size={24} className="text-teal-600" />,
      title: "Family Support Programs",
      desc: "Community-based services focused on family well-being and resilience."
    },
    {
      icon: <BookOpen size={24} className="text-orange-600" />,
      title: "Educational Materials",
      desc: "Guides and brochures to help identify and prevent child abuse."
    },
    {
      icon: <PhoneCall size={24} className="text-yellow-600" />,
      title: "Crisis Hotlines",
      desc: "24/7 helplines offering immediate assistance and guidance."
    },
    {
      icon: <HeartHandshake size={24} className="text-sky-600" />,
      title: "Counseling Networks",
      desc: "Partnerships with local therapists specializing in trauma recovery."
    }
  ];

  return (
    <section id="resources" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <span className="font-bold tracking-widest uppercase text-orange-600 text-xs mb-4 block">Support & Info</span>
            <h2 className="text-4xl md:text-5xl font-display text-stone-900 mb-6">Community Resources</h2>
            <p className="text-stone-700 font-medium text-lg leading-relaxed mb-8">
              Learn more about available resources that support children and families through a range of community-based services designed to foster healing and growth.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {resources.map((res, i) => (
                <a href="#" key={i} className="flex gap-4 group p-4 -mx-4 rounded-2xl hover:bg-stone-50 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-stone-50 group-hover:bg-white flex items-center justify-center shrink-0 border border-stone-100 group-hover:border-stone-200 transition-colors shadow-sm">
                    {res.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 mb-1 group-hover:text-teal-700 transition-colors">{res.title}</h4>
                    <p className="text-stone-600 text-sm leading-relaxed">{res.desc}</p>
                  </div>
                </a>
              ))}
            </div>
            <a href="#" className="inline-block mt-10 px-8 py-4 bg-teal-800 text-white font-bold rounded-full hover:bg-teal-700 transition-colors uppercase tracking-wider text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5">
              View All Resources
            </a>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=1200" 
                alt="Community Support" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-orange-50 p-8 rounded-[2rem] border border-orange-100 shadow-xl max-w-xs hidden md:block">
              <p className="text-orange-900 font-medium leading-relaxed italic">
                "Together we can build a safer environment for every child to thrive."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
