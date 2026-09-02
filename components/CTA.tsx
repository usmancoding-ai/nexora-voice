import React from 'react';

export default function CTA() {
  return (
    <section className="py-16 bg-gradient-to-r from-slate-900 to-slate-800 text-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-4">
          Ready to Automate Your WhatsApp Filtering?
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-2xl mx-auto leading-snug">
          Start Filtering Your Marketing Leads in Background 24/7
        </h2>

        <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
          Multi-SIM auto-pool, persistent local storage, and carrier series generator built by Nexora Voice. Request your Free Trial or 1/3 Month license now.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#license-booking"
            className="w-full sm:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold rounded-xl shadow-lg transition-all"
          >
            Book License &amp; Free Trial Now
          </a>
          <a
            href="https://wa.me/923064814886?text=Hi%20Nexora%20Voice%2C%20I%20am%20ready%20to%20get%20the%20WA%20Filter%20Pro%20tool."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <span>Live Chat (+92 306 4814886)</span>
          </a>
        </div>

      </div>
    </section>
  );
}
