// ============================================================
// src/components/Pulse/CityHeatGrid.tsx
// Spatial urban smog tile grid with EPA band legend & .sr-only twin
// ============================================================

import { memo, type ReactElement } from 'react';
import type { UrbanZone } from '@/types';
import { calculateAQICategory } from '@/lib/compute';
import { AQI_STYLE_BY_CATEGORY } from '@/lib/constants';
import { AlertIcon } from '@/components/ui/icons';

interface CityHeatGridProps {
  zones: UrbanZone[];
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
}

const LEGEND_BANDS = [
  { label: '0–50 Good', dotClass: 'bg-[var(--aqi-good)]' },
  { label: '51–100 Mod', dotClass: 'bg-[var(--aqi-moderate)]' },
  { label: '101–150 Sens', dotClass: 'bg-[var(--aqi-sensitive)]' },
  { label: '151–200 Unhlth', dotClass: 'bg-[var(--aqi-unhealthy)]' },
  { label: '201+ Severe', dotClass: 'bg-[var(--aqi-very-unhealthy)]' },
] as const;

/**
 * Spatial tile map of monitored urban sectors with EPA legend and `.sr-only` twin list.
 */
export const CityHeatGrid = memo(function CityHeatGrid({
  zones,
  selectedZoneId,
  onSelectZone,
}: CityHeatGridProps): ReactElement {
  return (
    <div className="lg:col-span-7 obs-panel p-5 flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-base font-bold text-[var(--obs-text)]">
            Urban Smog Heatmap
          </h2>
          <p className="text-xs text-[var(--obs-text-muted)]">
            Select a municipal sector tile to inspect live boundary telemetry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono-num text-[var(--obs-text-muted)]">
          {LEGEND_BANDS.map((band) => (
            <span key={band.label} className="inline-flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${band.dotClass}`} aria-hidden="true" />
              {band.label}
            </span>
          ))}
        </div>
      </div>

      {/* Screen-reader twin representation */}
      <ul className="sr-only" aria-label="Urban air quality heatmap description">
        {zones.map((z) => (
          <li key={z.zoneId}>
            {z.zoneName}: AQI {z.aqi} ({z.category}), dominant pollutant {z.dominantPollutant}, wind{' '}
            {z.windSpeedKmh} km/h{z.inversionRisk ? ', atmospheric inversion trap active' : ''}.
          </li>
        ))}
      </ul>

      {/* Interactive Tile Map */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {zones.map((zone) => {
          const isSelected = zone.zoneId === selectedZoneId;
          const style = AQI_STYLE_BY_CATEGORY[calculateAQICategory(zone.aqi)];
          return (
            <button
              key={zone.zoneId}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectZone(zone.zoneId)}
              className={`text-left p-4 rounded-[var(--radius-md)] border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                isSelected
                  ? 'bg-[var(--obs-elevated)] border-[var(--obs-breath)] ring-1 ring-[var(--obs-breath)]/40'
                  : 'bg-[var(--obs-elevated)]/60 border-[var(--obs-border)] hover:border-[var(--obs-border-strong)]'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${style.dotClass}`}
                    aria-hidden="true"
                  />
                  <span className="font-display font-bold text-sm text-[var(--obs-text)] truncate">
                    {zone.zoneName}
                  </span>
                </div>
                <div className="text-[11px] font-mono-num text-[var(--obs-text-muted)] mt-1">
                  PM2.5 {zone.pm25} µg/m³ • {zone.windSpeedKmh} km/h
                </div>
                {zone.inversionRisk && (
                  <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--aqi-moderate)] mt-1">
                    <AlertIcon className="w-3 h-3" />
                    <span>Inversion Trap</span>
                  </div>
                )}
              </div>

              <div className="text-right shrink-0">
                <div className={`font-mono-num text-2xl font-extrabold ${style.textClass}`}>
                  {zone.aqi}
                </div>
                <div className="text-[10px] font-mono-num uppercase text-[var(--obs-text-subtle)]">
                  AQI
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
});
