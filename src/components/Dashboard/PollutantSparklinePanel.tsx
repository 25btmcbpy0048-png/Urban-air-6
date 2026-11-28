// ============================================================
// src/components/Dashboard/PollutantSparklinePanel.tsx
// Multi-parameter pollutant sparkline breakdown panel
// ============================================================

import { memo } from 'react';
import { Sparkline } from '@/components/shared/Sparkline';
import type { PollutantReading } from '@/types';

interface PollutantSparklinePanelProps {
  zoneName: string;
  pollutantBreakdown: PollutantReading[];
}

const DEFAULT_BADGE_CLASS = 'bg-emerald-950 text-emerald-400 border border-emerald-500/40';
const CRITICAL_BADGE_CLASS = 'bg-red-950 text-red-400 border border-red-500/40';
const WARNING_BADGE_CLASS = 'bg-amber-950 text-amber-400 border border-amber-500/40';

const STATUS_BADGE_CLASSES: Record<string, string> = {
  Hazardous: CRITICAL_BADGE_CLASS,
  Critical: CRITICAL_BADGE_CLASS,
  Unhealthy: WARNING_BADGE_CLASS,
  Moderate: WARNING_BADGE_CLASS,
  High: WARNING_BADGE_CLASS,
};

/**
 * Renders the 5-pollutant sparkline trend panel for the selected urban sector.
 */
export const PollutantSparklinePanel = memo(function PollutantSparklinePanel({
  zoneName,
  pollutantBreakdown,
}: PollutantSparklinePanelProps) {
  return (
    <div className="lg:col-span-5 bg-slate-900/60 rounded-3xl border border-slate-700/50 p-6 flex flex-col justify-between gap-4">
      <div>
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span aria-hidden="true">📈</span> Pollutant Trend Sparklines
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Multi-parameter gas and particle telemetry ({zoneName})
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {pollutantBreakdown.map((pollutant) => {
          const badgeClass = STATUS_BADGE_CLASSES[pollutant.status] ?? DEFAULT_BADGE_CLASS;
          return (
            <div
              key={pollutant.type}
              className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-3 flex items-center justify-between gap-3"
            >
              <div className="min-w-[90px]">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-sm text-white">{pollutant.type}</span>
                  <span className="text-[10px] text-slate-400">({pollutant.unit})</span>
                </div>
                <div className="text-xs font-semibold text-slate-200 mt-0.5">
                  {pollutant.current}{' '}
                  <span className="text-[10px] text-slate-400">/ max {pollutant.threshold}</span>
                </div>
              </div>

              <div className="flex-1 flex justify-center">
                <Sparkline
                  values={pollutant.history}
                  color={pollutant.current > pollutant.threshold ? '#ef4444' : '#10b981'}
                  width={130}
                  height={32}
                  label={`${pollutant.type} 7-hour trend`}
                />
              </div>

              <div className="text-right min-w-[70px]">
                <span
                  className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeClass}`}
                >
                  {pollutant.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-[11px] text-slate-400 bg-slate-800/30 rounded-xl p-3 border border-slate-700/30">
        💡 <strong>Winter Smog Insight:</strong> Secondary PM2.5 formation surges when ambient
        humidity exceeds 75% in the presence of vehicle-emitted NO2 and sulfur precursors.
      </div>
    </div>
  );
});
