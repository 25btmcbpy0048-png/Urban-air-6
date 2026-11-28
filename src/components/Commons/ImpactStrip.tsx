// ============================================================
// src/components/Commons/ImpactStrip.tsx
// Collective neighborhood CO2 and PM2.5 offset strip
// ============================================================

import { memo, type ReactElement } from 'react';
import { Stat } from '@/components/ui/Stat';

interface ImpactStripProps {
  totalCo2Kg: number;
  totalPm25Grams: number;
}

/**
 * Displays neighborhood-wide emission reduction counters derived from active pledges.
 */
export const ImpactStrip = memo(function ImpactStrip({
  totalCo2Kg,
  totalPm25Grams,
}: ImpactStripProps): ReactElement {
  return (
    <div className="obs-panel p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div>
        <span className="font-mono-num text-[11px] uppercase tracking-widest text-[var(--obs-breath)] font-semibold">
          Collective Neighborhood Resilience
        </span>
        <h2 className="font-display text-2xl font-extrabold text-[var(--obs-text)] mt-1">
          Community Smog Abatement Dashboard
        </h2>
        <p className="text-xs text-[var(--obs-text-muted)] mt-1.5 max-w-xl leading-relaxed">
          Coordinated household pledges—eliminating backyard burning, carpooling, and wet-sweeping
          corridors—cut local PM2.5 peaks by up to 28%.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 shrink-0 min-w-[280px]">
        <Stat
          label="CO₂ Prevented"
          value={totalCo2Kg}
          unit="kg"
          accentClass="text-[var(--obs-breath)]"
        />
        <Stat label="PM2.5 Averted" value={totalPm25Grams} unit="g" />
      </div>
    </div>
  );
});
