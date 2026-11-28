// ============================================================
// src/components/ui/ZoneTile.tsx
// Memoized urban sector telemetry tile with EPA AQI badge
// ============================================================

import { memo, type ReactElement } from 'react';
import type { UrbanZone } from '@/types';
import { calculateAQICategory } from '@/lib/compute';
import { AQI_STYLE_BY_CATEGORY } from '@/lib/constants';
import { AlertIcon } from './icons';

interface ZoneTileProps {
  zone: UrbanZone;
  isSelected: boolean;
  onSelect: (zoneId: string) => void;
}

/**
 * Memoized urban sector telemetry card with AQI badge and inversion indicator.
 */
export const ZoneTile = memo(function ZoneTile({
  zone,
  isSelected,
  onSelect,
}: ZoneTileProps): ReactElement {
  const aqiStyle = AQI_STYLE_BY_CATEGORY[calculateAQICategory(zone.aqi)];

  return (
    <article
      aria-label={`${zone.zoneName} air quality status`}
      className={`obs-panel p-4 flex flex-col justify-between gap-3 transition-transform hover:-translate-y-0.5 ${
        isSelected ? 'border-[var(--obs-breath)] ring-1 ring-[var(--obs-breath)]/40' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display font-bold text-sm text-[var(--obs-text)] leading-snug">
            {zone.zoneName}
          </h3>
          <p className="text-xs text-[var(--obs-text-muted)] mt-0.5">
            Primary:{' '}
            <span className="font-semibold text-[var(--obs-text)]">{zone.dominantPollutant}</span>
          </p>
        </div>
        <div
          className={`px-2.5 py-1 rounded-full text-[11px] font-mono-num font-bold flex items-center gap-1.5 shrink-0 ${aqiStyle.badgeClass}`}
        >
          <span className={`w-2 h-2 rounded-full ${aqiStyle.dotClass}`} aria-hidden="true" />
          <span>AQI {zone.aqi}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs py-2 px-2.5 obs-subpanel">
        <div>
          <div className="text-[var(--obs-text-subtle)] text-[10px] uppercase">PM2.5</div>
          <div className="font-mono-num font-bold text-[var(--obs-text)]">{zone.pm25} µg</div>
        </div>
        <div>
          <div className="text-[var(--obs-text-subtle)] text-[10px] uppercase">Wind</div>
          <div className="font-mono-num font-bold text-[var(--obs-text)]">
            {zone.windSpeedKmh} km/h
          </div>
        </div>
        <div>
          <div className="text-[var(--obs-text-subtle)] text-[10px] uppercase">Temp</div>
          <div className="font-mono-num font-bold text-[var(--obs-text)]">
            {zone.temperatureC}°C
          </div>
        </div>
      </div>

      {zone.inversionRisk && (
        <div className="flex items-center gap-1.5 text-xs text-[var(--aqi-moderate)] bg-[var(--aqi-moderate)]/10 px-2.5 py-1.5 rounded-[var(--radius-sm)] border border-[var(--aqi-moderate)]/35">
          <AlertIcon className="w-3.5 h-3.5 shrink-0" />
          <span className="font-medium">Atmospheric Inversion Trap</span>
        </div>
      )}

      <button
        type="button"
        onClick={() => onSelect(zone.zoneId)}
        aria-pressed={isSelected}
        className={`w-full min-h-[44px] py-2 rounded-[var(--radius-sm)] text-xs font-semibold transition-colors cursor-pointer ${
          isSelected
            ? 'bg-[var(--obs-breath)] text-[var(--obs-on-breath)]'
            : 'bg-[var(--obs-elevated)] text-[var(--obs-text-muted)] border border-[var(--obs-border)] hover:text-[var(--obs-text)]'
        }`}
      >
        {isSelected ? 'Active Telemetry' : 'Switch Telemetry'}
      </button>
    </article>
  );
});
