import React from 'react';
import '../style.css';
export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 bg-gradient-to-b from-white via-slate-50 to-slate-100/70">
      {/* Decorative Grid & Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-emerald-100/60 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Release Badge */}
          <div className="my-class inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/5 border border-slate-900/10 text-slate-800 text-xs font-bold uppercase tracking-wider mb-6 shadow-sm ">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-emerald-700 whitespace-nowrap">Multi-SIM Distributed Workspace</span>
            <span className="text-slate-300">•</span>
            <span className="whitespace-nowrap">Powered by Nexora Voice</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
            <span className="text-slate-950">WhatsApp Filter Pro</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-800">
              Multi-SIM Auto-Pool &amp; Number Validator
            </span>
          </h1>

          {/* Subtitle with Key Features & Persistent Auto-Save info */}
          <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto"> Connect up to <strong className="text-slate-900 font-bold">50+ WhatsApp accounts simultaneously</strong> in a unified distributed pool. Start your bulk filter and leave your PC — the software will automatically continue filtering non-stop in the background while keeping all your data 100% safe. During filtering, you can use your mobile phone normally without any worries. </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#license-booking"
              className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              <span>Book License &amp; Free Trial</span>
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>

            <a
              href="#workspace-preview"
              className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-emerald-900 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 rounded-xl transition-all shadow-sm"
            >
              <span>Explore Workspace UI</span>
            </a>

            <a
              href="https://wa.me/923064814886?text=Hi%20Nexora%20Voice%2C%20I%20want%20to%20inquire%20about%20the%20WhatsApp%20Filter%20Pro%20Multi-SIM%20software."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-all shadow-sm"
            >
              <svg className="w-4 h-4 fill-emerald-600 shrink-0" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.72 2.796.72 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.706-5.768-5.706zm3.374 8.163c-.144.405-.837.774-1.17.825-.311.05-.712.073-2.316-.583-1.604-.656-2.616-2.28-2.697-2.388-.08-.108-.644-.858-.644-1.636 0-.777.407-1.16.552-1.317.145-.157.316-.197.422-.197.106 0 .211.002.304.006.098.005.228-.037.357.273.132.316.45 1.096.49 1.176.04.08.067.173.013.28-.053.107-.08.173-.16.267-.08.093-.167.208-.239.28-.08.08-.163.167-.07.327.093.16.413.682.886 1.103.608.542 1.121.71 1.281.79.16.08.254.067.347-.04.094-.107.4-.467.507-.627.107-.16.214-.133.36-.08.147.053.934.44 1.094.52.16.08.267.12.307.187.04.066.04.386-.104.791z"/>
              </svg>
              <span>Direct Chat (+92 306 4814886)</span>
            </a>
          </div>

          {/* Key Advantage Badges */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left small-card">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="text-xs font-bold text-slate-400 uppercase whitespace-nowrap">Multi-SIM Power</div>
              <div className="text-xl font-extrabold text-slate-900 mt-1 whitespace-nowrap">1 to 50+ Accounts</div>
              <div className="text-[11px] text-emerald-600 font-semibold mt-0.5 whitespace-nowrap">Auto-Rotating Pool</div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="text-xs font-bold text-slate-400 uppercase whitespace-nowrap">Background Safe</div>
              <div className="text-xl font-extrabold text-emerald-600 mt-1 whitespace-nowrap">Auto-Save 24/7</div>
              <div className="text-[11px] text-slate-500 mt-0.5 whitespace-nowrap">Leave PC Running</div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="text-xs font-bold text-slate-400 uppercase whitespace-nowrap">Mobile Protected</div>
              <div className="text-xl font-extrabold text-slate-900 mt-1 whitespace-nowrap">Use Mobile Freely</div>
              <div className="text-[11px] text-emerald-600 font-semibold mt-0.5 whitespace-nowrap">No Disconnects</div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="text-xs font-bold text-slate-400 uppercase whitespace-nowrap">High Yield Output</div>
              <div className="text-xl font-extrabold text-slate-900 mt-1 whitespace-nowrap">1-Click TXT &amp; CSV</div>
              <div className="text-[11px] text-emerald-600 font-semibold mt-0.5 whitespace-nowrap">Active / Inactive Split</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
