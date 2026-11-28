// ============================================================
// src/components/Pulse/PollutantTrends.tsx
// 5-pollutant sparklines with delta indicators and EPA threshold chips
// ============================================================

import { memo, type ReactElement } from 'react';
import { Sparkline } from '@/components/ui/Sparkline';
import type { PollutantReading } from '@/types';

interface PollutantTrendsProps {
  zoneName: string;
  pollutantBreakdown: PollutantReading[];
}

const STATUS_BADGE: Record<string, string> = {
  Hazardous:
    'bg-[var(--aqi-unhealthy)]/15 text-[var(--aqi-unhealthy)] border-[var(--aqi-unhealthy)]/40',
  Critical:
    'bg-[var(--aqi-unhealthy)]/15 text-[var(--aqi-unhealthy)] border-[var(--aqi-unhealthy)]/40',
  Unhealthy:
    'bg-[var(--aqi-moderate)]/15 text-[var(--aqi-moderate)] border-[var(--aqi-moderate)]/40',
  Moderate:
    'bg-[var(--aqi-moderate)]/15 text-[var(--aqi-moderate)] border-[var(--aqi-moderate)]/40',
  High: 'bg-[var(--aqi-moderate)]/15 text-[var(--aqi-moderate)] border-[var(--aqi-moderate)]/40',
};

const DEFAULT_BADGE =
  'bg-[var(--obs-breath-soft)] text-[var(--obs-breath)] border-[var(--obs-breath)]/35';

function computeDelta(history: number[]): { delta: number; arrow: string } {
  if (history.length < 2) return { delta: 0, arrow: '→' };
  const prev = history[history.length - 2] ?? 0;
  const curr = history[history.length - 1] ?? 0;
  const diff = Math.round((curr - prev) * 10) / 10;
  if (diff > 0) return { delta: diff, arrow: '↑' };
  if (diff < 0) return { delta: diff, arrow: '↓' };
  return { delta: 0, arrow: '→' };
}

/**
 * Displays the 5-pollutant sparkline panel with period deltas and threshold status badges.
 */
export const PollutantTrends = memo(function PollutantTrends({
  zoneName,
  pollutantBreakdown,
}: PollutantTrendsProps): ReactElement {
  return (
    <div className="lg:col-span-5 obs-panel p-5 flex flex-col justify-between gap-4">
      <div>
        <h2 className="font-display text-base font-bold text-[var(--obs-text)]">
          Pollutant Trend Sparklines
        </h2>
        <p className="text-xs text-[var(--obs-text-muted)]">
          7-hour multi-parameter telemetry ({zoneName})
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        {pollutantBreakdown.map((pollutant) => {
          const { delta, arrow } = computeDelta(pollutant.history);
          const badgeClass = STATUS_BADGE[pollutant.status] ?? DEFAULT_BADGE;
          const isElevated = pollutant.current > pollutant.threshold;
          return (
            <div
              key={pollutant.type}
              className="obs-subpanel px-3.5 py-2.5 flex items-center justify-between gap-3"
            >
              <div className="min-w-[92px]">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono-num font-bold text-xs text-[var(--obs-text)]">
                    {pollutant.type}
                  </span>
                  <span className="text-[10px] text-[var(--obs-text-subtle)]">
                    ({pollutant.unit})
                  </span>
                </div>
                <div className="font-mono-num text-xs font-semibold text-[var(--obs-text)] mt-0.5">
                  {pollutant.current}{' '}
                  <span className="text-[10px] text-[var(--obs-text-subtle)]">
                    {arrow} {delta > 0 ? `+${delta}` : delta}
                  </span>
                </div>
              </div>

              <div className="flex-1 flex justify-center">
                <Sparkline
                  values={pollutant.history}
                  color={isElevated ? 'var(--aqi-unhealthy)' : 'var(--obs-breath)'}
                  width={120}
                  height={30}
                  label={`${pollutant.type} 7-hour trend`}
                />
              </div>

              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${badgeClass}`}
              >
                {pollutant.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
});
