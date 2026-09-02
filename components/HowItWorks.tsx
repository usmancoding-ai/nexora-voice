import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Import Number List',
      description: 'Upload your contacts via Excel (.xlsx), CSV, or plain text file. The software auto-cleans country codes and formats in seconds.'
    },
    {
      step: '02',
      title: 'Launch High-Speed Scan',
      description: 'Click "Start Filter". The multi-threaded engine verifies active WhatsApp statuses at over 2,000+ numbers per second.'
    },
    {
      step: '03',
      title: 'Export 100% Active Leads',
      description: 'Download your verified, high-converting active WhatsApp leads with 1-click and load them into your bulk messaging platform.'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/70 border border-emerald-300 px-3 py-1 rounded-full">
            Quick 3-Step Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            How Nexora WA Filter Works
          </h2>
          <p className="mt-3 text-slate-600">
            No complex setup required. Install the software, paste your license key, and start filtering within 60 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-50/80 rounded-2xl p-8 border border-slate-200 relative overflow-hidden group hover:border-emerald-300 hover:bg-white hover:shadow-md transition-all"
            >
              <div className="text-4xl font-black text-slate-200 group-hover:text-emerald-500/30 transition-colors mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
