// ============================================================
// src/components/Community/CollectiveImpactBanner.tsx
// Collective neighborhood CO2 and PM2.5 offset KPI banner
// ============================================================

import { memo } from 'react';

interface CollectiveImpactBannerProps {
  totalCo2Kg: number;
  totalPm25Grams: number;
}

/**
 * Displays neighborhood-wide emission reduction KPIs derived from active pledges.
 */
export const CollectiveImpactBanner = memo(function CollectiveImpactBanner({
  totalCo2Kg,
  totalPm25Grams,
}: CollectiveImpactBannerProps) {
  return (
    <div className="bg-gradient-to-r from-emerald-950/60 to-slate-900/80 border border-emerald-500/40 rounded-3xl p-6 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <span className="text-xs uppercase font-bold tracking-wider text-emerald-400">
          Collective Neighborhood Resilience Impact
        </span>
        <h2 className="text-2xl font-black text-white mt-1">Community Smog Abatement Dashboard</h2>
        <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
          When neighbors coordinate emission curbs—eliminating backyard burning, coordinating
          carpools, and wet-sweeping streets—local PM2.5 levels decrease by up to 28%.
        </p>
      </div>

      <div className="flex gap-4">
        <div className="bg-slate-900/80 border border-emerald-500/40 rounded-2xl p-4 text-center min-w-[140px]">
          <span className="text-[10px] text-slate-400 uppercase font-bold">CO₂ Prevented</span>
          <div className="text-3xl font-black text-emerald-400 mt-1">
            {totalCo2Kg} <span className="text-xs text-slate-400">kg</span>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-sky-500/40 rounded-2xl p-4 text-center min-w-[140px]">
          <span className="text-[10px] text-slate-400 uppercase font-bold">PM2.5 Averted</span>
          <div className="text-3xl font-black text-sky-400 mt-1">
            {totalPm25Grams} <span className="text-xs text-slate-400">g</span>
          </div>
        </div>
      </div>
    </div>
  );
});
