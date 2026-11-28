// ============================================================
// src/lib/constants/thresholds.ts
// Domain thresholds, simulation deltas, IAQ targets, and AQI style tokens
// ============================================================

import { AQICategory } from '@/types';

/**
 * EPA ambient pollutant reference thresholds used for UI status & contribution %.
 */
export const POLLUTANT_THRESHOLDS = {
  /** EPA 24-hour PM2.5 moderate upper bound (µg/m³). */
  PM25_UG_M3: 35.4,
  /** PM2.5 hazardous cutoff for UI badge (µg/m³). */
  PM25_HAZARDOUS_UG_M3: 55,
  /** PM2.5 normalization denominator for contribution % (µg/m³). */
  PM25_NORM_UG_M3: 150,
  /** EPA 24-hour PM10 moderate upper bound (µg/m³). */
  PM10_UG_M3: 154,
  /** PM10 normalization denominator for contribution % (µg/m³). */
  PM10_NORM_UG_M3: 250,
  /** EPA annual/1h NO2 reference threshold (ppb). */
  NO2_PPB: 53,
  /** NO2 normalization denominator for contribution % (ppb). */
  NO2_NORM_PPB: 100,
  /** EPA 8-hour CO threshold (ppm). */
  CO_PPM: 9.0,
  /** EPA 8-hour O3 threshold (ppb). */
  O3_PPB: 70,
} as const;

/**
 * Telemetry simulation engine step deltas (AQI points and µg/m³).
 */
export const SIMULATION_DELTAS = {
  /** AQI increase applied when simulating a winter smog spike (AQI points). */
  SMOG_SPIKE_AQI: 45,
  /** PM2.5 increase applied during a smog spike (µg/m³). */
  SMOG_SPIKE_PM25: 35,
  /** AQI decrease applied when simulating solar wind cleansing (AQI points). */
  CLEANSE_AQI: 50,
  /** PM2.5 decrease applied during solar wind cleansing (µg/m³). */
  CLEANSE_PM25: 40,
  /** Minimum simulated AQI floor (AQI points). */
  MIN_AQI: 35,
  /** Maximum EPA AQI scale ceiling (AQI points). */
  MAX_AQI: 500,
  /** Minimum simulated PM2.5 floor (µg/m³). */
  MIN_PM25: 10,
} as const;

/**
 * Indoor Air Quality (IAQ) calculation targets and bounds.
 */
export const IAQ_DEFAULTS = {
  /** Hospital-grade target Air Changes per Hour (ACH). */
  TARGET_ACH: 4,
  /** Passive baseline ACH when no mechanical purifier is active (ACH). */
  PASSIVE_ACH: 0.3,
  /** Target particulate reduction fraction for clean-time estimate (80%). */
  CLEAN_TARGET_RATIO: 0.8,
  /** Sentinel duration returned when purifier CADR is zero (minutes). */
  NO_PURIFIER_SENTINEL_MINS: 999,
  /** Upper display cap before showing "No Purifier" label (minutes). */
  MAX_DISPLAY_CLEAN_MINS: 120,
  /** Minimum configurable room floor area (m²). */
  MIN_ROOM_AREA_SQM: 4,
} as const;

/** Default fallback commute distance when no graph route is resolved (km). */
export const DEFAULT_ROUTE_DISTANCE_KM = 8.0;

export interface AqiStyleToken {
  textClass: string;
  glowBgClass: string;
  badgeClass: string;
  dotClass: string;
  headerBorderClass: string;
}

/**
 * Static Tailwind class tokens mapped by EPA AQI category to avoid inline styles.
 */
export const AQI_STYLE_BY_CATEGORY: Record<AQICategory, AqiStyleToken> = {
  [AQICategory.Good]: {
    textClass: 'text-[var(--aqi-good)]',
    glowBgClass: 'bg-[var(--aqi-good)]',
    badgeClass: 'bg-[var(--aqi-good)]/15 border border-[var(--aqi-good)]/60 text-[var(--aqi-good)]',
    dotClass: 'bg-[var(--aqi-good)]',
    headerBorderClass: 'border-[var(--aqi-good)]/45',
  },
  [AQICategory.Moderate]: {
    textClass: 'text-[var(--aqi-moderate)]',
    glowBgClass: 'bg-[var(--aqi-moderate)]',
    badgeClass:
      'bg-[var(--aqi-moderate)]/15 border border-[var(--aqi-moderate)]/60 text-[var(--aqi-moderate)]',
    dotClass: 'bg-[var(--aqi-moderate)]',
    headerBorderClass: 'border-[var(--aqi-moderate)]/45',
  },
  [AQICategory.UnhealthySensitive]: {
    textClass: 'text-[var(--aqi-sensitive)]',
    glowBgClass: 'bg-[var(--aqi-sensitive)]',
    badgeClass:
      'bg-[var(--aqi-sensitive)]/15 border border-[var(--aqi-sensitive)]/60 text-[var(--aqi-sensitive)]',
    dotClass: 'bg-[var(--aqi-sensitive)]',
    headerBorderClass: 'border-[var(--aqi-sensitive)]/45',
  },
  [AQICategory.Unhealthy]: {
    textClass: 'text-[var(--aqi-unhealthy)]',
    glowBgClass: 'bg-[var(--aqi-unhealthy)]',
    badgeClass:
      'bg-[var(--aqi-unhealthy)]/15 border border-[var(--aqi-unhealthy)]/60 text-[var(--aqi-unhealthy)]',
    dotClass: 'bg-[var(--aqi-unhealthy)]',
    headerBorderClass: 'border-[var(--aqi-unhealthy)]/45',
  },
  [AQICategory.VeryUnhealthy]: {
    textClass: 'text-[var(--aqi-very-unhealthy)]',
    glowBgClass: 'bg-[var(--aqi-very-unhealthy)]',
    badgeClass:
      'bg-[var(--aqi-very-unhealthy)]/15 border border-[var(--aqi-very-unhealthy)]/60 text-[var(--aqi-very-unhealthy)]',
    dotClass: 'bg-[var(--aqi-very-unhealthy)]',
    headerBorderClass: 'border-[var(--aqi-very-unhealthy)]/45',
  },
  [AQICategory.Hazardous]: {
    textClass: 'text-[var(--aqi-hazardous)]',
    glowBgClass: 'bg-[var(--aqi-hazardous)]',
    badgeClass:
      'bg-[var(--aqi-hazardous)]/15 border border-[var(--aqi-hazardous)]/60 text-[var(--aqi-hazardous)]',
    dotClass: 'bg-[var(--aqi-hazardous)]',
    headerBorderClass: 'border-[var(--aqi-hazardous)]/45',
  },
};
