'use client';

import React, { useState } from 'react';

export default function BuyForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    whatsappNumber: '',
    country: 'Pakistan',
    planDuration: 'Free Trial (Test before purchase)',
    waSlots: '1 to 5 WhatsApp Accounts',
    parallelTasks: '1 Filter Task at a time',
    pcs: '1 Windows PC',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [bookingReceipt, setBookingReceipt] = useState<any>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const constructWhatsAppUrl = () => {
    const text = `*Booking Request - WhatsApp Filter Pro*\n==============================\n*Booking ID:* ${bookingReceipt?.bookingId || `NEX-${Date.now().toString().slice(-6)}`}\n*Plan Duration:* ${formData.planDuration}\n*WhatsApp Accounts Login:* ${formData.waSlots}\n*Running Filter Tasks (1 Time):* ${formData.parallelTasks}\n*Windows PC Machines:* ${formData.pcs}\n------------------------------\n*Client Name:* ${formData.fullName}\n*Email:* ${formData.email}\n*WhatsApp Phone:* ${formData.whatsappNumber}\n*Country / City:* ${formData.country || 'Pakistan'}\n*Message / Requirements:* ${formData.message || 'Please provide trial / license files & machine setup.'}\n==============================\nPlease confirm booking and share software setup details.`;
    return `https://wa.me/923064814886?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit booking request.');
      }

      setBookingReceipt(data.receipt || {
        bookingId: `NEX-BK-${Date.now().toString().slice(-6)}`,
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
        planDuration: formData.planDuration,
        waSlots: formData.waSlots,
        parallelTasks: formData.parallelTasks,
        pcs: formData.pcs,
        clientName: formData.fullName,
        email: formData.email,
        whatsappNumber: formData.whatsappNumber,
        country: formData.country
      });
      setStatus('success');
    } catch (err: any) {
      console.error(err);
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please submit again or reach out on WhatsApp.');
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      whatsappNumber: '',
      country: 'Pakistan',
      planDuration: 'Free Trial (Test before purchase)',
      waSlots: '1 to 5 WhatsApp Accounts',
      parallelTasks: '1 Filter Task at a time',
      pcs: '1 Windows PC',
      message: ''
    });
    setStatus('idle');
    setBookingReceipt(null);
  };

  return (
    <section id="license-booking" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 border border-emerald-300 px-3.5 py-1 rounded-full">
            Instant Access &amp; License Desk
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Book License Key or Free Trial
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Fill out the details below to request a Free Trial or 1-Month / 3-Months License. Our desk will process your machine activation and deliver the complete setup.
          </p>
        </div>

        {/* Feature Pill Banners for Background Safe & Mobile Safe */}
        <div className="mb-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm shrink-0">
              ⚡
            </span>
            <div>
              <div className="font-bold text-slate-900">Background 24/7 Filter</div>
              <div className="text-[11px] text-slate-500">Start the filter and leave your PC.</div>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm shrink-0">
              💾
            </span>
            <div>
              <div className="font-bold text-slate-900">100% Persistent Auto-Save</div>
              <div className="text-[11px] text-slate-500">All data is safely stored in the database.</div>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm shrink-0">
              📱
            </span>
            <div>
              <div className="font-bold text-slate-900">Use Mobile Phone Freely</div>
              <div className="text-[11px] text-slate-500">WhatsApp call &amp; chat safely use karein</div>
            </div>
          </div>
        </div>

        {/* Main Card Container */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          
          {status === 'success' && bookingReceipt ? (
            /* SUCCESS CONFIRMATION RECEIPT */
            <div className="p-8 sm:p-12 text-center">
              <div className="w-16 h-16 bg-emerald-100 border border-emerald-300 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-full border border-emerald-200">
                Booking Reference: {bookingReceipt.bookingId}
              </span>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
                Booking Registered Successfully!
              </h3>

              <p className="text-slate-600 text-sm max-w-lg mx-auto mt-2">
                Shukriya <strong>{bookingReceipt.clientName}</strong>! Aapki request register kar li gayi hai aur confirmation notification <strong>info.nexoravoice@gmail.com</strong> par queue kardi gayi hai.
              </p>

              {/* Receipt Summary Card */}
              <div className="mt-8 bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left max-w-lg mx-auto">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 pb-2 border-b border-slate-200">
                  License &amp; Hardware Summary
                </div>
                <dl className="grid grid-cols-2 gap-y-3 text-xs">
                  <dt className="text-slate-500">Plan Duration:</dt>
                  <dd className="font-bold text-slate-900 text-right">{bookingReceipt.planDuration}</dd>

                  <dt className="text-slate-500">WhatsApp Logins:</dt>
                  <dd className="font-bold text-slate-900 text-right">{bookingReceipt.waSlots}</dd>

                  <dt className="text-slate-500">Parallel Tasks:</dt>
                  <dd className="font-bold text-slate-900 text-right">{bookingReceipt.parallelTasks}</dd>

                  <dt className="text-slate-500">Windows PC Machines:</dt>
                  <dd className="font-bold text-slate-900 text-right">{bookingReceipt.pcs}</dd>

                  <dt className="text-slate-500">Client WhatsApp:</dt>
                  <dd className="font-bold text-slate-900 text-right">{bookingReceipt.whatsappNumber}</dd>

                  <dt className="text-slate-500">Registered Date:</dt>
                  <dd className="font-semibold text-slate-700 text-right">{bookingReceipt.date}</dd>
                </dl>
              </div>

              {/* Direct WhatsApp Call to Action */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={constructWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-lg transition-all"
                >
                  <svg className="w-5 h-5 fill-white shrink-0" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.72 2.796.72 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.706-5.768-5.706zm3.374 8.163c-.144.405-.837.774-1.17.825-.311.05-.712.073-2.316-.583-1.604-.656-2.616-2.28-2.697-2.388-.08-.108-.644-.858-.644-1.636 0-.777.407-1.16.552-1.317.145-.157.316-.197.422-.197.106 0 .211.002.304.006.098.005.228-.037.357.273.132.316.45 1.096.49 1.176.04.08.067.173.013.28-.053.107-.08.173-.16.267-.08.093-.167.208-.239.28-.08.08-.163.167-.07.327.093.16.413.682.886 1.103.608.542 1.121.71 1.281.79.16.08.254.067.347-.04.094-.107.4-.467.507-.627.107-.16.214-.133.36-.08.147.053.934.44 1.094.52.16.08.267.12.307.187.04.066.04.386-.104.791z"/>
                  </svg>
                  <span>1-Click WhatsApp Activation (+92 306 4814886)</span>
                </a>

                <button
                  onClick={resetForm}
                  className="w-full sm:w-auto px-5 py-3.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-xl transition-all"
                >
                  Book Another License
                </button>
              </div>

            </div>
          ) : (
            /* BOOKING FORM INPUTS */
            <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6">
              
              {/* Form Title & Top Banner */}
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold text-slate-900">
                  License &amp; Multi-SIM Setup Form
                </h3>
                <p className="text-slate-500 text-xs mt-1">
                  Specify your requirements for WhatsApp accounts, parallel filtering channels, and PC licenses.
                </p>
              </div>

              {/* Error Box if any */}
              {status === 'error' && (
                <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-center gap-2">
                  <svg className="w-4 h-4 text-rose-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Section 1: Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="e.g. Muhammad Usman"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g. usman@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    WhatsApp / Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="whatsappNumber"
                    required
                    placeholder="e.g. +92 306 4814886"
                    value={formData.whatsappNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 placeholder:text-slate-400 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Country / City
                  </label>
                  <input
                    type="text"
                    name="country"
                    placeholder="e.g. Pakistan (Lahore) / UAE / UK"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Section 2: Plan Duration Selection (Free Trial, 1 Month, 3 Month) */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Plan Duration &amp; License Option <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'Free Trial (Test before purchase)', title: '🆓 Free Trial', desc: 'Full testing access before purchase' },
                    { id: '1 Month License', title: '📅 1 Month Plan', desc: 'Standard 30-day single or multi-SIM key' },
                    { id: '3 Months License', title: '📆 3 Months Plan', desc: 'Quarterly business license with priority updates' },
                  ].map((plan) => (
                    <label
                      key={plan.id}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        formData.planDuration === plan.id
                          ? 'border-emerald-500 bg-emerald-50/50 shadow-sm ring-1 ring-emerald-500'
                          : 'border-slate-200 bg-slate-50/50 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-sm">{plan.title}</span>
                        <input
                          type="radio"
                          name="planDuration"
                          value={plan.id}
                          checked={formData.planDuration === plan.id}
                          onChange={handleChange}
                          className="text-emerald-600 focus:ring-emerald-500"
                        />
                      </div>
                      <span className="text-[11px] text-slate-500 mt-2 leading-relaxed">{plan.desc}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Section 3: Technical Specs (WhatsApp accounts, parallel tasks, Windows PCs) */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* 1. Kitne WhatsApp accounts login karne hain */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    WhatsApp Logins Needed
                  </label>
                  <select
                    name="waSlots"
                    value={formData.waSlots}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900"
                  >
                    <option value="1 to 5 WhatsApp Accounts">1 to 5 WhatsApp Accounts</option>
                    <option value="5 to 15 WhatsApp Accounts">5 to 15 WhatsApp Accounts</option>
                    <option value="20 to 50+ Accounts (High Speed Pool)">20 to 50+ Accounts (Auto-Pool)</option>
                    <option value="Custom Scale (50+ Accounts)">Custom Scale (50+ Accounts)</option>
                  </select>
                  <span className="text-[10px] text-slate-400 mt-1 block">How many SIMs can you link to WhatsApp?</span>
                </div>

                {/* 2. 1 time par kitne filter running karne hain */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Parallel Running Filters
                  </label>
                  <select
                    name="parallelTasks"
                    value={formData.parallelTasks}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900"
                  >
                    <option value="1 Filter Task at a time">1 Filter Task at a time</option>
                    <option value="2 to 5 Parallel Filters Running">2 to 5 Filters at 1 time</option>
                    <option value="10+ Multi-Country Parallel Filters">10+ Multi-Country Parallel Filters</option>
                  </select>
                  <span className="text-[10px] text-slate-400 mt-1 block">Filtering tasks running simultaneously.</span>
                </div>

                {/* 3. Kitni Windows PCs par login karna hai */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Windows PC Installations
                  </label>
                  <select
                    name="pcs"
                    value={formData.pcs}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900"
                  >
                    <option value="1 Windows PC">1 Windows PC Machine</option>
                    <option value="2 Windows PCs">2 Windows PC Machines</option>
                    <option value="3 to 5 Windows PCs">3 to 5 Windows PCs</option>
                    <option value="Unlimited / Agency Network">Unlimited / Agency Network</option>
                  </select>
                  <span className="text-[10px] text-slate-400 mt-1 block">How many computers/laptops will you run it on?</span>
                </div>

              </div>

              {/* Section 4: Message / Additional Requirements */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Message / Special Requirements
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="If you have any questions about specific country numbers, custom filter criteria, or trial setup..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 placeholder:text-slate-400 resize-none"
                />
              </div>

              {/* Submit Action */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-4 px-6 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base rounded-2xl shadow-xl hover:shadow-2xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {status === 'submitting' ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Registering Your Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Book License Key / Request Free Trial</span>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>

              <div className="text-center text-[11px] text-slate-400">
                🔒 Data safe &amp; confidential. Delivery handled directly by Nexora Voice official desk (<strong>info.nexoravoice@gmail.com</strong>).
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
