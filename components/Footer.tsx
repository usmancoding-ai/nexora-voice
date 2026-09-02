import React from 'react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-slate-100 border-t border-slate-200 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-2">
            <Logo />
            <p className="text-slate-500 max-w-sm leading-relaxed mt-2">
              Nexora WA Filter is an enterprise-grade WhatsApp contact validation suite designed for high-performance marketing teams, agencies, and outbound lead generation.
            </p>
            <div className="text-slate-500 font-medium">
              Powered by <strong className="text-slate-800">Nexora Voice</strong>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider mb-3">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-emerald-700 transition-colors">Features</a></li>
              <li><a href="#workspace-preview" className="hover:text-emerald-700 transition-colors">Workspace Software UI</a></li>
              <li><a href="#generator-section" className="hover:text-emerald-700 transition-colors">Country Number Generator</a></li>
              <li><a href="#license-booking" className="hover:text-emerald-700 transition-colors">Book License &amp; Free Trial</a></li>
              <li><a href="#dialer-preview" className="hover:text-indigo-700 transition-colors">Nexora Dialer (Upcoming)</a></li>
              <li><a href="#faq" className="hover:text-emerald-700 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Col 3: Official Contact */}
          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider mb-3">Official Desk</h4>
            <ul className="space-y-2.5">
              <li>
                <span className="block text-slate-400 text-[11px]">Email Orders &amp; Support:</span>
                <a href="mailto:info.nexoravoice@gmail.com" className="font-semibold text-slate-800 hover:text-emerald-700">
                  info.nexoravoice@gmail.com
                </a>
              </li>
              <li>
                <span className="block text-slate-400 text-[11px]">WhatsApp Helpline:</span>
                <a
                  href="https://wa.me/923064814886"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  +92 306 4814886
                </a>
              </li>
              <li>
                <span className="block text-slate-400 text-[11px]">Response Time:</span>
                <span className="text-slate-600">Instant / Under 15 minutes</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-[11px]">
          <div>
            © {new Date().getFullYear()} Nexora Voice. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600">Terms of Service</a>
            <a href="#license-booking" className="hover:text-slate-600">License Agreement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
