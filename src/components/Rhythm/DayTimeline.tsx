// ============================================================
// src/components/Rhythm/DayTimeline.tsx
// Vertical hourly rhythm timeline with "now" marker & expandable "why"
// ============================================================

import { memo, type ReactElement } from 'react';
import type { DailyRoutinePlan, SlotRecommendation } from '@/types';
import { Chip, type ChipTone } from '@/components/ui/Chip';
import { Disclosure } from '@/components/ui/Disclosure';

interface DayTimelineProps {
  routinePlan: DailyRoutinePlan;
  zoneName: string;
}

const RECOMMENDATION_META: Record<
  SlotRecommendation,
  { label: string; tone: ChipTone; barClass: string }
> = {
  'safe-outdoor': {
    label: 'Safe Outdoor',
    tone: 'breath',
    barClass: 'border-s-[var(--aqi-good)]',
  },
  'moderate-caution': {
    label: 'Moderate Caution',
    tone: 'warning',
    barClass: 'border-s-[var(--aqi-moderate)]',
  },
  'mask-required': {
    label: 'N95 Required',
    tone: 'warning',
    barClass: 'border-s-[var(--aqi-sensitive)]',
  },
  'indoor-only': {
    label: 'Indoor Only',
    tone: 'danger',
    barClass: 'border-s-[var(--aqi-unhealthy)]',
  },
};

/**
 * Vertical hourly schedule timeline with a live "now" marker and expandable rationale.
 */
export const DayTimeline = memo(function DayTimeline({
  routinePlan,
  zoneName,
}: DayTimelineProps): ReactElement {
  const currentHour = new Date().getHours();

  return (
    <div className="obs-panel p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-bold text-[var(--obs-text)]">
            Hourly Exposure Rhythm ({zoneName})
          </h3>
          <p className="text-xs text-[var(--obs-text-muted)]">
            Color-coded dispersion windows with expandable atmospheric rationale.
          </p>
        </div>
        <Chip tone="breath">Now ~ {String(currentHour).padStart(2, '0')}:00</Chip>
      </div>

      <ol className="flex flex-col gap-3">
        {routinePlan.hourlySchedule.map((slot, index) => {
          const meta = RECOMMENDATION_META[slot.recommendation];
          const nextHour = routinePlan.hourlySchedule[index + 1]?.hour ?? 24;
          const isNow = currentHour >= slot.hour && currentHour < nextHour;

          return (
            <li
              key={slot.hour}
              className={`obs-subpanel p-4 border-s-4 ${meta.barClass} ${
                isNow ? 'ring-1 ring-[var(--obs-breath)]/50' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-num text-sm font-bold text-[var(--obs-text)]">
                    {slot.timeLabel}
                  </span>
                  {isNow && <Chip tone="breath">NOW</Chip>}
                  <span className="font-display font-semibold text-sm text-[var(--obs-text)]">
                    {slot.activity}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono-num text-xs text-[var(--obs-text-muted)]">
                    Pred. AQI {slot.predictedAQI}
                  </span>
                  <Chip tone={meta.tone}>{meta.label}</Chip>
                </div>
              </div>

              <Disclosure summary="Why this window">
                <p>{slot.healthImpactNotes}</p>
                <p className="mt-1 text-[var(--obs-breath)]">{slot.environmentalOffsetNotes}</p>
              </Disclosure>
            </li>
          );
        })}
      </ol>
    </div>
  );
});
