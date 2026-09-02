'use client';

import React, { useState } from 'react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Can I leave my computer while filtering is in progress?',
      a: 'Absolutely! WhatsApp Filter Pro runs on a background engine. You can start filtering 100,000+ numbers and leave your PC — the software will automatically continue the validation process nonstop in the background.'
    },
    {
      q: 'Can I use WhatsApp on my mobile while filtering is in progress?',
      a: 'Yes! The software performs verification through background sockets. You can normally use your mobile phone for calls, daily chats, and status updates without affecting the filtering process or disconnecting WhatsApp.'
    },
    {
      q: 'How is my data saved, and is there any risk of data loss?',
      a: 'The software uses persistent local database storage that continuously saves every verified Active and Inactive number in real time. In case of a power outage or system restart, your data remains safe with zero data loss.'
    },
    {
      q: 'How can I get the Free Trial and activate my License?',
      a: 'Select the Free Trial or 1/3 Month License in the form above and submit it, or message our official WhatsApp desk at (+92 306 4814886) directly. Our technical team will deliver the setup files and license key within 10–15 minutes.'
    },
    {
      q: 'How many WhatsApp accounts and parallel tasks can I run at the same time?',
      a: 'You can connect 1 to 50+ WhatsApp accounts. You can run Master Auto-Pool mode, where all accounts automatically rotate together, or divide filtering tasks across separate accounts for parallel multi-tasking.'
    },
    {
      q: 'Which countries and mobile operators are supported in the Number Generator?',
      a: 'In addition to all major Pakistani networks (Jazz 0300, Telenor 0345, Zong 0312, Ufone 0333), the Number Generator supports the USA (+1), UK (+44), UAE (+971), Saudi Arabia (+966), all international country prefixes, and custom series generation.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/70 border border-emerald-300 px-3 py-1 rounded-full">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Common Questions &amp; Answers
          </h2>
          <p className="mt-3 text-slate-600 text-sm">
            Everything you need to know about background filtering, mobile safety, and license booking.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="my-faq border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50 transition-all"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="p-4 w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 text-sm sm:text-base hover:bg-slate-100/60 transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className={`p-1 rounded-full bg-white border border-slate-200 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}