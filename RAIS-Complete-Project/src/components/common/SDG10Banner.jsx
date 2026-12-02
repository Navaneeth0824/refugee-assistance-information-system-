import React from 'react';
import { Shield, Sparkles, HeartHandshake, Globe, Scale, CheckCircle2 } from 'lucide-react';
import { SDG_10_INFO } from '../../utils/constants';

export const SDG10Banner = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-red-600/20 border border-red-500/30 rounded-xl">
            <Scale className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-red-400">UN SDG 10: Reduced Inequalities</div>
            <div className="text-xs text-slate-300 font-medium">Equitable Humanitarian Aid Distribution & Verification</div>
          </div>
        </div>
        <span className="text-xs bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1 rounded-full font-semibold hidden sm:inline-block">
          Targets 10.2 & 10.7
        </span>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-slate-900 border border-slate-800 text-white rounded-3xl p-6 sm:p-10 shadow-xl">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl">
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <span className="px-3 py-1 bg-red-600 text-white font-black text-xs tracking-wider uppercase rounded-full shadow-sm">
            UN SDG 10
          </span>
          <span className="text-slate-300 text-xs font-bold uppercase tracking-wider">
            Supporting Sustainable Development Goal 10 — Reduced Inequalities
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-3">
          Ensuring Universal Access to Humanitarian Rights & Dignity
        </h3>

        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 max-w-3xl">
          RAIS directly aligns with the United Nations Sustainable Development Goals by eliminating administrative discrimination, accelerating verified aid requests, and guaranteeing that displaced populations receive equal protection and support.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 pt-2">
          {SDG_10_INFO.points.map((point, index) => (
            <div key={index} className="flex items-start gap-2.5 bg-slate-800/80 rounded-xl p-3.5 border border-slate-700/80 hover:border-red-500/30 transition">
              <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span className="text-xs text-slate-200 font-semibold leading-snug">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
