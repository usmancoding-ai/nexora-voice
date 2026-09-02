'use client';

import React, { useState } from 'react';

export default function SoftwareShowcase() {
  const [selectedCountry, setSelectedCountry] = useState('PK (+92)');
  const [selectedNetwork, setSelectedNetwork] = useState('Jazz / Mobilink (0300)');
  const [seriesDigits, setSeriesDigits] = useState('+92300 12');
  const [quantity, setQuantity] = useState(500);
  const [isSimulating, setIsSimulating] = useState(false);
  const [progress, setProgress] = useState(68);

  const sampleActiveNumbers = [
    { num: '+92 306 4814886', op: 'Jazz PK', status: 'Active (Business)', speed: '11ms' },
    { num: '+92 300 1245890', op: 'Jazz PK', status: 'Active (Personal)', speed: '14ms' },
    { num: '+92 300 1298412', op: 'Jazz PK', status: 'Active (Personal)', speed: '12ms' },
    { num: '+92 300 1276331', op: 'Jazz PK', status: 'Active (Business)', speed: '16ms' },
    { num: '+92 300 1211094', op: 'Jazz PK', status: 'Active (Personal)', speed: '9ms' }
  ];

  const sampleInactiveNumbers = [
    { num: '+92 300 1200341', op: 'Jazz PK', status: 'Not On WhatsApp', speed: '12ms' },
    { num: '+92 300 1288920', op: 'Jazz PK', status: 'Unassigned / Dead', speed: '15ms' },
    { num: '+92 300 1255410', op: 'Jazz PK', status: 'Not On WhatsApp', speed: '13ms' }
  ];

  return (
    <section id="workspace-preview" className="py-20 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 border border-emerald-300 px-3.5 py-1 rounded-full">
            Real Software Workspace
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            WhatsApp Filter Pro: Multi-SIM &amp; Background Engine
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Exact interactive view of the desktop software workspace. Connect multiple WhatsApp SIM accounts, generate carrier number series, and leave it running in the background — all results are saved to your local database in real-time.
          </p>
        </div>

        {/* Software Frame (Modern Professional Layout) */}
        <div className="max-w-6xl mx-auto bg-slate-900 text-slate-100 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden font-sans">
          
          {/* Top Bar Header */}
          <div className="bg-slate-950 px-5 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            
            {/* App Title and User Badge */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 flex items-center justify-center text-[9px] font-black text-slate-950">✓</span>
                <span className="text-base font-extrabold text-white tracking-tight">WhatsApp Filter Pro</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700">
                👤 Usman
              </span>
            </div>

            {/* Telemetry Stats Bar */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs font-medium text-slate-300">
              <span className="bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 text-emerald-400">
                🖥 Windows: <strong className="text-white">1 / 1</strong>
              </span>
              <span className="bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 text-emerald-400">
                📱 WhatsApps: <strong className="text-white">1 / 50</strong>
              </span>
              <span className="bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 text-emerald-300">
                💾 Auto-Save: <strong className="text-white">Active (DB Safe)</strong>
              </span>
              <span className="bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 text-amber-400">
                📅 License: <strong className="text-slate-200">Active</strong>
              </span>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5">
                <span>+ Link New WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Subheader: Auto-Pool Status */}
          <div className="bg-slate-900/90 px-6 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-emerald-950 text-emerald-400 border border-emerald-800/80 rounded-lg font-bold flex items-center gap-1.5">
                ⭐ Master Auto-Pool (1 Accounts Connected)
              </span>
              <div className="flex items-center gap-2 bg-slate-950 px-3 py-1 rounded-lg border border-slate-800 text-slate-300">
                <span>📱 +923064814886</span>
                <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">335 / 10,000 Quota</span>
              </div>
            </div>
            <div className="text-[11px] text-emerald-400 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Background Running • Mobile WhatsApp Safe</span>
            </div>
          </div>

          {/* 3 Step Working Panels */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 bg-slate-900/60">
            
            {/* STEP 1: Country & SIM Network Generator */}
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
                  <span>STEP 1: COUNTRY &amp; SIM NETWORK</span>
                  <span className="text-emerald-400 text-[10px]">Auto Generator</span>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Select Target Country</label>
                    <select
                      value={selectedCountry}
                      onChange={(e) => setSelectedCountry(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="PK (+92)">Pakistan PK (+92)</option>
                      <option value="US (+1)">United States US (+1)</option>
                      <option value="UK (+44)">United Kingdom UK (+44)</option>
                      <option value="AE (+971)">United Arab Emirates AE (+971)</option>
                      <option value="SA (+966)">Saudi Arabia SA (+966)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Select SIM Network / Operator</label>
                    <select
                      value={selectedNetwork}
                      onChange={(e) => setSelectedNetwork(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="Jazz / Mobilink (0300)">Jazz / Mobilink (0300 series)</option>
                      <option value="Telenor PK (0345)">Telenor PK (0345 series)</option>
                      <option value="Zong PK (0312)">Zong PK (0312 series)</option>
                      <option value="Ufone PK (0333)">Ufone PK (0333 series)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-400 font-semibold mb-1">Series Digits</label>
                      <input
                        type="text"
                        value={seriesDigits}
                        onChange={(e) => setSeriesDigits(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 font-semibold mb-1">Quantity</label>
                      <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800">
                <button
                  onClick={() => alert(`Generated ${quantity} unique numbers in ${seriesDigits} series.`)}
                  className="w-full py-2.5 bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/80 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>✨ Generate {quantity} Unique Numbers</span>
                </button>
              </div>
            </div>

            {/* STEP 2: Pool SIMs Telemetry */}
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
                  <span>STEP 2: POOL SIMS TELEMETRY</span>
                  <span className="px-2 py-0.5 bg-emerald-900 text-emerald-300 rounded text-[10px] font-bold">Protected</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Connected SIMs: <strong className="text-white">1 Accounts</strong></span>
                    <span>Auto-Save: <strong className="text-emerald-400">Local DB Active</strong></span>
                  </div>

                  {/* Connected Account Card */}
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <div>
                        <div className="font-mono text-white font-semibold">+923064814886</div>
                        <div className="text-[10px] text-slate-400">Jazz Primary SIM Channel</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-mono text-emerald-400">335 / 10000</div>
                      <span className="text-[9px] bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-800">● Ready</span>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-900/50 rounded-xl border border-dashed border-slate-800 text-center text-slate-500 text-[11px]">
                    + Add up to 50 WhatsApp accounts for parallel multi-threading
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 leading-tight">
                ℹ️ <strong>Background Auto-Save:</strong> All numbers verified are saved instantaneously to avoid data loss.
              </div>
            </div>

            {/* STEP 3: Execute Task */}
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
                  <span>STEP 3: EXECUTE TASK</span>
                  <span className="text-emerald-400 text-[10px] font-bold">🛡 Anti-Ban Active</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <div className="text-[11px] text-slate-400">Current Target Engine:</div>
                    <div className="font-semibold text-emerald-400 mt-0.5 flex items-center gap-1.5">
                      <span>⚡ Master Auto-Pool (Rotates all connected SIMs)</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                      <div className="text-slate-400 text-[11px]">Checked</div>
                      <div className="text-lg font-bold text-white font-mono">340</div>
                    </div>
                    <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                      <div className="text-slate-400 text-[11px]">Total Queued</div>
                      <div className="text-lg font-bold text-emerald-400 font-mono">500</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800">
                <button
                  onClick={() => setIsSimulating(!isSimulating)}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-xl text-xs font-extrabold shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span>{isSimulating ? 'Filtering Running in Background...' : 'Start Master Pool Filter (1 Accounts)'}</span>
                </button>
              </div>
            </div>

          </div>

          {/* Unified Progress Tracker */}
          <div className="px-6 py-4 bg-slate-950 border-t border-slate-800">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
              <span className="flex items-center gap-2">
                <span>🔄 Unified Progress Tracker (Background Running)</span>
                <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">Speed: 2,400/sec</span>
              </span>
              <span className="text-emerald-400 font-mono font-bold">{progress}% Complete</span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
            </div>
          </div>

          {/* Output Results Double Column (Active vs Inactive) */}
          <div className="p-6 bg-slate-950/90 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left: Active WhatsApp Numbers */}
            <div className="bg-slate-900 p-4 rounded-2xl border border-emerald-900/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    <span className="text-xs font-bold text-white">Active WhatsApp Numbers</span>
                    <span className="text-[11px] bg-emerald-950 text-emerald-400 font-mono px-2 py-0.5 rounded font-bold">455 Verified</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200 rounded border border-slate-700">
                      ⬇ TXT
                    </button>
                    <button className="px-2.5 py-1 bg-emerald-900 hover:bg-emerald-800 text-[11px] font-semibold text-emerald-200 rounded border border-emerald-700">
                      ⬇ CSV
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 font-mono text-xs max-h-48 overflow-y-auto pr-1">
                  {sampleActiveNumbers.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-slate-950 rounded-lg border border-slate-800/80">
                      <span className="text-white font-semibold">{item.num}</span>
                      <span className="text-[10px] text-slate-400">{item.op}</span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-950/70 px-1.5 py-0.5 rounded">{item.status}</span>
                      <span className="text-[10px] text-slate-500">{item.speed}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Inactive / Not on WhatsApp */}
            <div className="bg-slate-900 p-4 rounded-2xl border border-rose-950/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                    <span className="text-xs font-bold text-white">Inactive / Not On WhatsApp</span>
                    <span className="text-[11px] bg-rose-950 text-rose-400 font-mono px-2 py-0.5 rounded font-bold">45 Filtered</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200 rounded border border-slate-700">
                      ⬇ TXT
                    </button>
                    <button className="px-2.5 py-1 bg-rose-900 hover:bg-rose-800 text-[11px] font-semibold text-rose-200 rounded border border-rose-700">
                      ⬇ CSV
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 font-mono text-xs max-h-48 overflow-y-auto pr-1">
                  {sampleInactiveNumbers.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-slate-950 rounded-lg border border-slate-800/80">
                      <span className="text-slate-400 line-through">{item.num}</span>
                      <span className="text-[10px] text-slate-500">{item.op}</span>
                      <span className="text-[10px] text-rose-400 bg-rose-950/70 px-1.5 py-0.5 rounded">{item.status}</span>
                      <span className="text-[10px] text-slate-500">{item.speed}</span>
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
