// ============================================================
// src/components/Route/ModeCompare.tsx
// Ranked horizontal bar comparison inside accessible transit table
// ============================================================

import { memo, type ReactElement } from 'react';
import type { TransitRouteComparison } from '@/types';
import { Chip, type ChipTone } from '@/components/ui/Chip';

interface ModeCompareProps {
  comparisons: TransitRouteComparison[];
}

const RISK_TONE: Record<TransitRouteComparison['healthRiskRating'], ChipTone> = {
  minimal: 'breath',
  low: 'breath',
  moderate: 'warning',
  severe: 'danger',
};

/**
 * Ranked multi-modal commute exposure comparison with horizontal dose bars
 * and "Lowest exposure" highlight badge.
 */
export const ModeCompare = memo(function ModeCompare({
  comparisons,
}: ModeCompareProps): ReactElement {
  const sorted = [...comparisons].sort((a, b) => a.pm25ExposureDoseUg - b.pm25ExposureDoseUg);
  const maxDose = Math.max(...sorted.map((c) => c.pm25ExposureDoseUg), 1);

  return (
    <div className="obs-panel overflow-hidden">
      <div className="p-5 border-b border-[var(--obs-border)] flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-bold text-[var(--obs-text)]">
            Ranked Multi-Modal Inhaled Dose Comparison
          </h3>
          <p className="text-xs text-[var(--obs-text-muted)]">
            Sorted from lowest to highest inhaled PM2.5 dose (µg) across transit modes.
          </p>
        </div>
        <Chip tone="breath">Lowest exposure ranked #1</Chip>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[var(--obs-border)] text-[var(--obs-text-subtle)] text-[10px] uppercase tracking-wider font-mono-num">
              <th className="py-3 px-4">Mode</th>
              <th className="py-3 px-4">Time</th>
              <th className="py-3 px-4 min-w-[180px]">Inhaled Dose (µg PM2.5)</th>
              <th className="py-3 px-4">CO₂</th>
              <th className="py-3 px-4">Risk</th>
              <th className="py-3 px-4 hidden md:table-cell">Guidance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--obs-border)]">
            {sorted.map((row, idx) => {
              const isBest = idx === 0;
              return (
                <tr
                  key={row.mode}
                  className={
                    isBest ? 'bg-[var(--obs-breath-soft)]/50' : 'hover:bg-[var(--obs-elevated)]/40'
                  }
                >
                  <td className="py-3 px-4 font-semibold text-[var(--obs-text)]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span>{row.modeLabel}</span>
                      {isBest && <Chip tone="breath">Lowest exposure</Chip>}
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono-num text-[var(--obs-text-muted)]">
                    {row.durationMinutes} min
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <progress
                        value={row.pm25ExposureDoseUg}
                        max={maxDose}
                        aria-label={`${row.modeLabel} inhaled PM2.5 dose`}
                        className="flex-1 h-2 rounded-full overflow-hidden accent-[var(--obs-breath)] bg-[var(--obs-elevated)]"
                      />
                      <span className="font-mono-num font-bold text-[var(--obs-text)] w-14 text-right">
                        {row.pm25ExposureDoseUg} µg
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono-num text-[var(--obs-text-muted)]">
                    {row.co2EmissionsKg} kg
                  </td>
                  <td className="py-3 px-4">
                    <Chip tone={RISK_TONE[row.healthRiskRating]}>{row.healthRiskRating}</Chip>
                  </td>
                  <td className="py-3 px-4 text-[var(--obs-text-muted)] hidden md:table-cell">
                    {row.advisory}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
});
