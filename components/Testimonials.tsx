import React from 'react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Chaudhary Asif',
      role: 'Founder, Travel & Tourism Consultancy',
      content: 'We had over 80,000 inquiries in old spreadsheets. Nexora WA Filter processed the entire list in less than 40 minutes, filtering out over 22,000 inactive numbers. Our campaign reply rate doubled on the first day!',
      rating: 5
    },
    {
      name: 'Hamza Malik',
      role: 'Lead Generation Director, Digital Spark Agency',
      content: 'Before this tool, our WhatsApp senders were getting blocked constantly due to high bounce rates on dead numbers. Since using Nexora WA Filter, our delivery rate is 99% and zero accounts got flagged. Highly recommended!',
      rating: 5
    },
    {
      name: 'Raza Qureshi',
      role: 'E-commerce Marketing Manager',
      content: 'Super clean light interface, lightning fast filtering speed, and instant Excel export. The customer support team on WhatsApp helped us set up everything in 10 minutes.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/70 border border-emerald-300 px-3 py-1 rounded-full">
            Proven Results
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Trusted by 500+ Marketers & Agencies
          </h2>
          <p className="mt-3 text-slate-600">
            See how businesses use Nexora WA Filter to cut wasted marketing budget and boost verified client outreach.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <div
              key={i}
              className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(rev.rating)].map((_, idx) => (
                    <svg key={idx} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-600 text-sm italic leading-relaxed">
                  "{rev.content}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <div className="font-bold text-slate-900 text-sm">{rev.name}</div>
                <div className="text-xs text-slate-500">{rev.role}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
