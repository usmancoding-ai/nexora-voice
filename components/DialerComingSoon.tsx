import React from 'react';

export default function DialerComingSoon() {
  return (
    <section id="dialer-preview" className="py-20 bg-gradient-to-b from-slate-50 to-slate-100/80 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-700 shadow-2xl relative overflow-hidden">
          
          {/* Subtle background effects */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            
            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
              <span>Coming Soon • Nexora Voice Telephony Suite</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Nexora Auto &amp; Manual Dialer for Call Centers
            </h2>

            {/* Description */}
            <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Expand your outbound sales and support workflows. Nexora Voice is introducing high-performance <strong className="text-white">Predictive Auto-Dialing</strong> and <strong className="text-white">Agent-Assisted Manual Call Modules</strong> with live SIP trunking, call recording, and real-time CRM telemetry.
            </p>

            {/* Key Capabilities Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-medium">
              <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                <div className="text-indigo-300 font-bold text-sm">⚡ Predictive Auto-Dialer</div>
                <p className="text-slate-400 mt-1">Multi-line high volume outbound calling engine with instant live-answer detection.</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                <div className="text-emerald-300 font-bold text-sm">📞 Smart Manual Dialer</div>
                <p className="text-slate-400 mt-1">1-click softphone interface for customer support agents with call logs &amp; notes.</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                <div className="text-amber-300 font-bold text-sm">🔗 WhatsApp + Dialer Sync</div>
                <p className="text-slate-400 mt-1">Directly import your verified WhatsApp Filter leads into active calling queues.</p>
              </div>
            </div>

            {/* Early Access Action */}
            <div className="mt-8 pt-6 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-400">
                Want early beta access or wholesale SIP trunking routes for your team?
              </div>
              <a
                href="https://wa.me/923064814886?text=Hi%20Nexora%20Voice%2C%20I%20am%20interested%20in%20early%20access%20to%20the%20Auto%20%26%20Manual%20Dialer%20Suite."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all"
              >
                <span>Pre-Register for Dialer Early Access</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
