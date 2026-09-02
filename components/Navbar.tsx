'use client';

import React, { useState } from 'react';
import Logo from './Logo';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center shrink-0">
            <a href="#" className="flex items-center group">
              <Logo showPoweredBy={false} />
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 2xl:gap-8">
            <a
              href="#features"
              className="whitespace-nowrap text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
            >
              Features
            </a>
            
            <a
              href="#workspace-preview"
              className="whitespace-nowrap text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors flex items-center gap-1.5"
            >
              <span>Workspace UI</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">
                Multi-SIM
              </span>
            </a>

            <a
              href="#generator-section"
              className="whitespace-nowrap text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
            >
              Number Generator
            </a>

            <a
              href="#license-booking"
              className="whitespace-nowrap text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
            >
              Book License &amp; Free Trial
            </a>

            <a
              href="#dialer-preview"
              className="whitespace-nowrap text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors flex items-center gap-1.5"
            >
              <span>Auto Dialer</span>
              <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-bold">
                Upcoming
              </span>
            </a>

            <a
              href="#faq"
              className="whitespace-nowrap text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
            >
              FAQ
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href="https://wa.me/923064814886?text=Hello%20Nexora%20Voice%2C%20I%20want%20to%20inquire%20about%20the%20WhatsApp%20Filter%20Pro%20Multi-SIM%20software."
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-all shadow-sm shrink-0"
            >
              <svg className="w-4 h-4 fill-emerald-600 shrink-0" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.72 2.796.72 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.706-5.768-5.706zm3.374 8.163c-.144.405-.837.774-1.17.825-.311.05-.712.073-2.316-.583-1.604-.656-2.616-2.28-2.697-2.388-.08-.108-.644-.858-.644-1.636 0-.777.407-1.16.552-1.317.145-.157.316-.197.422-.197.106 0 .211.002.304.006.098.005.228-.037.357.273.132.316.45 1.096.49 1.176.04.08.067.173.013.28-.053.107-.08.173-.16.267-.08.093-.167.208-.239.28-.08.08-.163.167-.07.327.093.16.413.682.886 1.103.608.542 1.121.71 1.281.79.16.08.254.067.347-.04.094-.107.4-.467.507-.627.107-.16.214-.133.36-.08.147.053.934.44 1.094.52.16.08.267.12.307.187.04.066.04.386-.104.791z"/>
              </svg>
              <span>+92 306 4814886</span>
            </a>

            <a
              href="#license-booking"
              className="whitespace-nowrap inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all shadow-sm shrink-0"
            >
              Book License &amp; Free Trial
            </a>
          </div>

          {/* Mobile & Tablet menu toggle */}
          <div className="flex xl:hidden items-center gap-2 shrink-0">
            <a
              href="#license-booking"
              className="whitespace-nowrap px-3 py-1.5 text-xs font-bold text-white bg-slate-900 rounded-lg"
            >
              Book License
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile & Tablet Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-700 hover:text-emerald-600"
          >
            Features &amp; Background Engine
          </a>
          <a
            href="#workspace-preview"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-700 hover:text-emerald-600"
          >
            Workspace Software UI
          </a>
          <a
            href="#generator-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-700 hover:text-emerald-600"
          >
            Country Number Generator
          </a>
          <a
            href="#license-booking"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-700 hover:text-emerald-600"
          >
            Book License &amp; Free Trial
          </a>
          <a
            href="#dialer-preview"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
          >
            Nexora Auto &amp; Manual Dialer (Upcoming)
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-700 hover:text-emerald-600"
          >
            FAQ
          </a>
          <div className="pt-3 flex flex-col gap-2">
            <a
              href="https://wa.me/923064814886"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl"
            >
              WhatsApp Helpline: +92 306 4814886
            </a>
            <a
              href="#license-booking"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center w-full py-2.5 text-xs font-bold text-white bg-slate-900 rounded-xl"
            >
              Book License Key / Trial
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
