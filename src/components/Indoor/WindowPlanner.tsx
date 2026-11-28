// ============================================================
// src/components/Indoor/WindowPlanner.tsx
// 24-hour natural ventilation strip with open/closed atmospheric blocks
// ============================================================

import { memo, type ReactElement } from 'react';
import { Chip } from '@/components/ui/Chip';

interface WindowPlannerProps {
  currentAqi: number;
}

const HOURS_24 = Array.from({ length: 24 }, (_, h) => h);

function getHourState(hour: number, currentAqi: number): 'open' | 'caution' | 'closed' {
  if (currentAqi > 200) return 'closed';
  if (hour >= 13 && hour <= 16) return 'open';
  if (hour >= 6 && hour <= 10) return 'closed';
  if (hour >= 18 && hour <= 22) return 'closed';
  return 'caution';
}

/**
 * 24-hour natural ventilation strip indicating safe cross-ventilation windows vs inversion traps.
 */
export const WindowPlanner = memo(function WindowPlanner({
  currentAqi,
}: WindowPlannerProps): ReactElement {
  const isSevere = currentAqi > 200;

  return (
    <div className="obs-panel p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-bold text-[var(--obs-text)]">
            24-Hour Natural Ventilation Strip
          </h3>
          <p className="text-xs text-[var(--obs-text-muted)]">
            {isSevere
              ? `Outdoor AQI is ${currentAqi} (>200). Keep all exterior windows sealed and run HEPA.`
              : 'Open windows only during midday thermal dispersion (13:00–16:00).'}
          </p>
        </div>

        <div className="flex items-center gap-2 text-[10px]">
          <Chip tone="breath">Open</Chip>
          <Chip tone="warning">Caution</Chip>
          <Chip tone="danger">Seal</Chip>
        </div>
      </div>

      <span className="sr-only">
        {isSevere
          ? 'All 24 hours marked sealed due to severe outdoor AQI above 200.'
          : 'Safe ventilation window from 13:00 to 16:00; morning inversion trap 06:00 to 10:00 and evening peak 18:00 to 22:00 marked sealed.'}
      </span>

      <div className="grid grid-cols-12 sm:grid-cols-24 gap-1">
        {HOURS_24.map((h) => {
          const state = getHourState(h, currentAqi);
          const colorClass =
            state === 'open'
              ? 'bg-[var(--obs-breath)] text-[var(--obs-on-breath)]'
              : state === 'caution'
                ? 'bg-[var(--aqi-moderate)]/25 text-[var(--obs-text)] border border-[var(--aqi-moderate)]/40'
                : 'bg-[var(--aqi-unhealthy)]/20 text-[var(--obs-text-muted)] border border-[var(--aqi-unhealthy)]/30';

          return (
            <div
              key={h}
              className={`h-10 rounded-[6px] flex flex-col items-center justify-center font-mono-num text-[10px] font-bold ${colorClass}`}
            >
              <span>{String(h).padStart(2, '0')}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
});
