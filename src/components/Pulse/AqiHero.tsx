// ============================================================
// src/components/Pulse/AqiHero.tsx
// Observatory AQI hero with animated radial EPA gauge and count-up numeral
// ============================================================

import { memo, useEffect, useState, type ReactElement } from 'react';
import type { InversionRiskResult } from '@/lib/compute';
import type { AqiStyleToken } from '@/lib/constants';
import { AQICategory, type UrbanZone } from '@/types';
import { Chip } from '@/components/ui/Chip';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { AlertIcon, BoltIcon, CheckIcon, WindIcon } from '@/components/ui/icons';

interface AqiHeroProps {
  currentZone: UrbanZone;
  aqiCategory: AQICategory;
  aqiStyle: AqiStyleToken;
  inversionStatus: InversionRiskResult;
  onSimulateSpike: () => void;
  onSimulateCleanse: () => void;
}

const HEALTH_VERDICT: Record<AQICategory, string> = {
  [AQICategory.Good]:
    'Clean boundary layer. Safe for all outdoor activity and natural ventilation.',
  [AQICategory.Moderate]:
    'Acceptable air quality; unusually sensitive individuals should pace exertion.',
  [AQICategory.UnhealthySensitive]:
    'Sensitive groups (children, asthmatics, elderly) should limit prolonged outdoor effort.',
  [AQICategory.Unhealthy]:
    'Everyone may experience airway irritation. Move exercise indoors and run HEPA.',
  [AQICategory.VeryUnhealthy]:
    'Health alert: keep windows sealed, run purifiers at 4+ ACH, wear N95 outside.',
  [AQICategory.Hazardous]:
    'Emergency conditions: avoid all outdoor exertion and seal indoor perimeters.',
};

const EPA_BANDS = [
  { color: 'var(--aqi-good)', start: 0, end: 50 },
  { color: 'var(--aqi-moderate)', start: 50, end: 100 },
  { color: 'var(--aqi-sensitive)', start: 100, end: 150 },
  { color: 'var(--aqi-unhealthy)', start: 150, end: 200 },
  { color: 'var(--aqi-very-unhealthy)', start: 200, end: 300 },
  { color: 'var(--aqi-hazardous)', start: 300, end: 500 },
] as const;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

/**
 * Primary AQI instrument panel with animated radial EPA gauge, count-up numeral,
 * plain-language health verdict, inversion risk chip, and simulation segmented control.
 */
export const AqiHero = memo(function AqiHero({
  currentZone,
  aqiCategory,
  aqiStyle,
  inversionStatus,
  onSimulateSpike,
  onSimulateCleanse,
}: AqiHeroProps): ReactElement {
  const [displayAqi, setDisplayAqi] = useState<number>(currentZone.aqi);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayAqi(currentZone.aqi);
      return;
    }

    const start = displayAqi;
    const end = currentZone.aqi;
    if (start === end) return;

    const durationMs = 320;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      setDisplayAqi(Math.round(start + (end - start) * progress));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [currentZone.aqi, displayAqi]);

  const clampedAqi = Math.max(0, Math.min(500, currentZone.aqi));
  const needleAngle = -125 + (clampedAqi / 500) * 250;
  const needleTip = polarToCartesian(110, 110, 68, needleAngle);

  return (
    <div className="obs-panel obs-contour-bg p-6 md:p-8 relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Radial EPA Gauge */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center">
          <span className="sr-only">
            EPA AQI radial gauge reading {currentZone.aqi} ({aqiCategory}) in {currentZone.zoneName}
          </span>
          <svg
            viewBox="0 0 220 175"
            className="w-full max-w-[240px]"
            aria-hidden="true"
            role="presentation"
          >
            {EPA_BANDS.map((band) => {
              const a1 = -125 + (band.start / 500) * 250;
              const a2 = -125 + (band.end / 500) * 250;
              return (
                <path
                  key={band.start}
                  d={describeArc(110, 110, 82, a1, a2)}
                  fill="none"
                  stroke={band.color}
                  strokeWidth="12"
                  strokeLinecap="butt"
                  strokeOpacity="0.85"
                />
              );
            })}
            <path
              d={describeArc(110, 110, 62, -125, needleAngle)}
              fill="none"
              stroke="var(--obs-breath)"
              strokeWidth="3"
              strokeLinecap="round"
              className="obs-gauge-arc"
            />
            <line
              x1="110"
              y1="110"
              x2={needleTip.x}
              y2={needleTip.y}
              stroke="var(--obs-text)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="110" cy="110" r="5" fill="var(--obs-breath)" />
            <text
              x="24"
              y="164"
              fill="var(--obs-text-subtle)"
              fontSize="10"
              className="font-mono-num"
            >
              0
            </text>
            <text
              x="182"
              y="164"
              fill="var(--obs-text-subtle)"
              fontSize="10"
              className="font-mono-num"
            >
              500
            </text>
          </svg>
        </div>

        {/* Hero Readout & Verdict */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-[var(--obs-text-muted)]">
              <span className="font-mono-num uppercase tracking-widest text-[var(--obs-text-subtle)]">
                Sector
              </span>
              <span className="font-semibold text-[var(--obs-text)]">{currentZone.zoneName}</span>
              <span className="text-[var(--obs-text-subtle)]">•</span>
              <span>Dominant: {currentZone.dominantPollutant}</span>
            </div>

            <Chip tone={inversionStatus.isInversion ? 'warning' : 'breath'}>
              {inversionStatus.isInversion ? (
                <AlertIcon className="w-3.5 h-3.5" />
              ) : (
                <CheckIcon className="w-3.5 h-3.5" />
              )}
              <span className="capitalize">Inversion: {inversionStatus.severity}</span>
            </Chip>
          </div>

          <div className="flex flex-wrap items-baseline gap-4">
            <h1 className={`aqi-hero-numeral font-extrabold ${aqiStyle.textClass}`}>
              {displayAqi}
            </h1>
            <div className="flex flex-col gap-1">
              <span className="font-display text-xl md:text-2xl font-bold text-[var(--obs-text)]">
                {aqiCategory}
              </span>
              <p className="text-xs md:text-sm text-[var(--obs-text-muted)] max-w-xl leading-relaxed">
                {HEALTH_VERDICT[aqiCategory]}
              </p>
            </div>
          </div>

          {/* Boundary Layer Strip + Simulator Segmented Control */}
          <div className="pt-4 border-t border-[var(--obs-border)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--obs-text-muted)] font-mono-num">
              <span>Temp: {currentZone.temperatureC}°C</span>
              <span>RH: {currentZone.humidityPercent}%</span>
              <span>Wind: {currentZone.windSpeedKmh} km/h</span>
            </div>

            <SegmentedControl
              label="Telemetry Simulation Controls"
              options={[
                {
                  id: 'spike',
                  label: 'Smog spike',
                  icon: <BoltIcon className="w-3.5 h-3.5 text-[var(--aqi-unhealthy)]" />,
                  onSelect: onSimulateSpike,
                },
                {
                  id: 'clean',
                  label: 'Clean wind',
                  icon: <WindIcon className="w-3.5 h-3.5 text-[var(--obs-breath)]" />,
                  onSelect: onSimulateCleanse,
                },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
});
