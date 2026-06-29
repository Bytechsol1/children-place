import React from 'react';
import { Phone, ExternalLink, AlertCircle } from 'lucide-react';

export default function ReportAbuse() {
  const contacts = [
    {
      title: "Office of Children's Services",
      phones: ["(907) 357-9797", "1-800-478-4444"],
      extra: "(907) 269-3939",
      email: "reportchildabuse@alaska.gov",
      link: "reportchildabuse.alaska.gov",
      image: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Alaska State Troopers",
      phones: ["(907) 745-2131"],
      extra: "(907) 746-2338",
      image: "https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Wasilla Police Department",
      phones: ["(907) 352-5401"],
      extra: "(907) 357-7877",
      image: "https://images.unsplash.com/photo-1601758177266-bc599de87707?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Palmer Police Department",
      phones: ["(907) 745-4811"],
      extra: "(907) 745-4276",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section id="report" className="py-24 bg-orange-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <div className="lg:w-1/3 lg:sticky lg:top-32">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-8 text-orange-600 shadow-sm border border-orange-100">
              <AlertCircle size={28} />
            </div>
            <h2 className="text-4xl font-display text-stone-900 mb-6">Report Child Abuse</h2>
            <p className="text-stone-700 font-medium mb-8 text-lg leading-relaxed mix-blend-multiply">
              If you suspect child abuse, contact the Office of Children's Services (OCS) and local law enforcement immediately using the information provided.
            </p>
            <a 
              href="https://reportchildabuse.alaska.gov" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-orange-600 text-white font-bold rounded-full hover:bg-orange-700 transition-colors uppercase tracking-wider text-sm group shadow"
            >
              Report Online <ExternalLink size={16} className="text-orange-200 group-hover:text-white transition-colors" />
            </a>
          </div>

          <div className="lg:w-2/3 w-full grid sm:grid-cols-2 gap-6">
            {contacts.map((contact, i) => (
              <a href="#" key={i} className="bg-white rounded-[2rem] border border-orange-100/50 hover:border-orange-300 hover:shadow-xl transition-all overflow-hidden group flex flex-col">
                <div className="w-full h-32 overflow-hidden relative">
                   <img src={contact.image} alt={contact.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                   <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="p-8 flex-grow">
                  <h3 className="text-xl font-display text-stone-900 mb-6 group-hover:text-orange-600 transition-colors">{contact.title}</h3>
                  <div className="space-y-4">
                    {contact.phones.map((phone, pIdx) => (
                      <div key={pIdx} onClick={(e) => { e.preventDefault(); window.location.href = `tel:${phone.replace(/\D/g, '')}`; }} className="flex items-center gap-4 text-teal-700 hover:text-teal-900 font-bold group/phone z-10 relative">
                        <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center group-hover/phone:bg-teal-100 transition-colors border border-teal-100 fade">
                          <Phone size={16} className="text-teal-600" />
                        </div>
                        <span className="text-lg">{phone}</span>
                      </div>
                    ))}
                    {contact.extra && (
                      <div onClick={(e) => { e.preventDefault(); window.location.href = `tel:${contact.extra.replace(/\D/g, '')}`; }} className="flex items-center gap-4 text-stone-500 hover:text-stone-800 font-bold group/extra pl-1 z-10 relative">
                        <div className="w-8 h-8 flex items-center justify-center">
                          <Phone size={14} className="opacity-40" />
                        </div>
                        <span>{contact.extra}</span>
                      </div>
                    )}
                    {contact.email && (
                      <div className="pt-4 mt-2 border-t border-stone-100 z-10 relative">
                        <div onClick={(e) => { e.preventDefault(); window.location.href = `mailto:${contact.email}`; }} className="text-sm font-bold text-stone-600 hover:text-teal-700 truncate block">
                          {contact.email}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
