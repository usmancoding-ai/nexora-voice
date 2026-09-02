import React from 'react';

interface LogoProps {
  className?: string;
  showPoweredBy?: boolean;
}

export default function Logo({ className = "h-8 w-auto", showPoweredBy = false }: LogoProps) {
  return (
    <div className="flex items-center gap-2 shrink-0 select-none">
      {/* Stylized N Symbol with Voice Wave */}
      <svg
        viewBox="0 0 140 130"
        className="h-8 w-auto flex-shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 0,105 L 0,25 C 0,11.19 11.19,0 25,0 C 38.81,0 50,11.19 50,25 L 50,45 L 85,100 L 85,25 C 85,11.19 96.19,0 110,0 C 123.81,0 135,11.19 135,25 L 135,105 C 135,118.81 123.81,130 110,130 C 96.19,130 85,118.81 85,105 L 85,85 L 50,30 L 50,105 C 50,118.81 38.81,130 25,130 C 11.19,130 0,118.81 0,105 Z"
          fill="#0F172A"
        />
        <path
          d="M -2,82 Q 15,95 28,68 T 58,74 T 88,58 T 115,80 T 138,55"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="58" cy="74" r="7" fill="#FFFFFF" />
        <circle cx="58" cy="74" r="3.5" fill="#0F172A" />
      </svg>

      {/* Nexora Wordmark */}
      <div className="flex flex-col leading-none shrink-0">
        <span className="text-2xl font-black tracking-tight text-slate-900 font-sans whitespace-nowrap">
          exora
        </span>
        <span className="text-[9px] font-bold tracking-[0.35em] text-slate-800 uppercase mt-0.5 ml-0.5 whitespace-nowrap">
          VOICE
        </span>
      </div>

      {showPoweredBy && (
        <span className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-full whitespace-nowrap">
          WA Filter Suite
        </span>
      )}
    </div>
  );
}
