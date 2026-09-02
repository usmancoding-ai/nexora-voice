'use client';

import React, { useState } from 'react';

export default function NumberGeneratorSection() {
  const [country, setCountry] = useState('Pakistan (+92)');
  const [operator, setOperator] = useState('Jazz / Mobilink (0300)');
  const [series, setSeries] = useState('0300 123');
  const [count, setCount] = useState(10);
  const [generatedList, setGeneratedList] = useState<string[]>([
    '+923001234501',
    '+923001234502',
    '+923001234503',
    '+923001234504',
    '+923001234505',
    '+923001234506',
    '+923001234507',
    '+923001234508',
  ]);

  const handleGenerate = () => {
    const list: string[] = [];
    const prefix = country.includes('+92')
      ? '+92' + series.replace(/\D/g, '').slice(-7)
      : '+1' + series.replace(/\D/g, '').slice(-7);
    
    for (let i = 0; i < count; i++) {
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      list.push(`${prefix}${randomSuffix}`);
    }
    setGeneratedList(list);
  };

  return (
    <section id="generator-section" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Information */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 border border-emerald-300 px-3.5 py-1 rounded-full">
              Intelligent Lead Creation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Generate Thousands of Fresh Phone Series for Any Country
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Don't have contact databases? WhatsApp Filter Pro comes bundled with a powerful algorithmic country &amp; network generator. Pick your target region, choose cellular network prefixes, and instantly generate fresh candidate series for validation.
            </p>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">✓</span>
                <span><strong>Pakistan Carriers:</strong> Jazz (0300-0309), Telenor (0340-0349), Zong (0310-0318), Ufone (0330-0337).</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">✓</span>
                <span><strong>Global Coverage:</strong> United States (+1), United Kingdom (+44), UAE (+971), Saudi Arabia (+966), etc.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">✓</span>
                <span><strong>Duplicate Elimination:</strong> Auto-cleans and ensures 100% unique sequence outputs.</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#buy-form"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-md transition-all"
              >
                <span>Get Full Generator Suite</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Live Interactive Demo Generator */}
          <div className="lg:col-span-6 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Live Interactive Generator Tester
              </div>
              <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-semibold">
                Real-time Preview
              </span>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Target Country</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Pakistan (+92)">Pakistan (+92)</option>
                    <option value="United States (+1)">United States (+1)</option>
                    <option value="United Kingdom (+44)">United Kingdom (+44)</option>
                    <option value="UAE (+971)">UAE (+971)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-bold mb-1">Network Operator</label>
                  <select
                    value={operator}
                    onChange={(e) => setOperator(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Jazz / Mobilink (0300)">Jazz (0300 series)</option>
                    <option value="Telenor PK (0345)">Telenor (0345 series)</option>
                    <option value="Zong PK (0312)">Zong (0312 series)</option>
                    <option value="Ufone PK (0333)">Ufone (0333 series)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Series Digits</label>
                  <input
                    type="text"
                    value={series}
                    onChange={(e) => setSeries(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-bold mb-1">Count (Preview)</label>
                  <select
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value={10}>10 Numbers</option>
                    <option value={20}>20 Numbers</option>
                    <option value={50}>50 Numbers</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow transition-colors flex items-center justify-center gap-1.5"
              >
                <span>✨ Generate Sample Series</span>
              </button>

              {/* Generated Output Box */}
              <div className="mt-4">
                <div className="text-[11px] font-bold text-slate-500 mb-1 flex justify-between">
                  <span>Output Preview:</span>
                  <span>{generatedList.length} Items Generated</span>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-3 max-h-36 overflow-y-auto font-mono text-slate-800 text-xs grid grid-cols-2 gap-2">
                  {generatedList.map((num, idx) => (
                    <div key={idx} className="p-1 bg-slate-50 rounded border border-slate-100 text-center">
                      {num}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
