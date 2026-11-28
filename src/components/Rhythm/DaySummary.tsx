// ============================================================
// src/components/Rhythm/DaySummary.tsx
// Sticky desktop summary sidebar for routine KPIs and directives
// ============================================================

import { memo, type ReactElement } from 'react';
import type { DailyRoutinePlan } from '@/types';
import { Stat } from '@/components/ui/Stat';
import { CheckIcon } from '@/components/ui/icons';

interface DaySummaryProps {
  routinePlan: DailyRoutinePlan;
}

/**
 * Sticky desktop side panel displaying optimal outdoor window, inhaled dose,
 * carbon abatement, and actionable defense directives.
 */
export const DaySummary = memo(function DaySummary({ routinePlan }: DaySummaryProps): ReactElement {
  return (
    <aside aria-label="Daily routine summary" className="lg:sticky lg:top-20 flex flex-col gap-4">
      <Stat
        label="Optimal Outdoor Window"
        value={`${routinePlan.optimalOutdoorWindow.startHour}:00 – ${routinePlan.optimalOutdoorWindow.endHour}:00`}
        note={routinePlan.optimalOutdoorWindow.rationale}
        accentClass="text-[var(--obs-breath)]"
      />

      <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
        <Stat
          label="Predicted PM2.5 Dose"
          value={routinePlan.totalExposureScore}
          unit="µg·h"
          note="Avoiding morning inversion reduces intake by ~42%."
        />
        <Stat
          label="Carbon Abatement"
          value={routinePlan.carbonOffsetKg}
          unit="kg CO₂"
          note="Consolidated errands and clean transit shifts."
          accentClass="text-[var(--obs-breath)]"
        />
      </div>

      <div className="obs-panel p-4 flex flex-col gap-2.5">
        <h3 className="font-display text-sm font-bold text-[var(--obs-text)]">
          Defense Directives
        </h3>
        <ul className="flex flex-col gap-2 text-xs text-[var(--obs-text-muted)]">
          {routinePlan.generalAdvice.map((advice, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckIcon className="w-3.5 h-3.5 text-[var(--obs-breath)] shrink-0 mt-0.5" />
              <span>{advice}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
});
