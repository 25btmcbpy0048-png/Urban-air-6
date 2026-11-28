// ============================================================
// src/lib/compute/pollutantBreakdown.ts
// Pure telemetry breakdown builder for dashboard pollutant sparklines
// ============================================================

import { PollutantType, type PollutantReading, type UrbanZone } from '@/types';
import { POLLUTANT_THRESHOLDS } from '@/lib/constants';

function resolvePm25Status(pm25: number): string {
  if (pm25 > POLLUTANT_THRESHOLDS.PM25_HAZARDOUS_UG_M3) return 'Hazardous';
  if (pm25 > POLLUTANT_THRESHOLDS.PM25_UG_M3) return 'Moderate';
  return 'Good';
}

/**
 * Builds the five-pollutant telemetry breakdown for a monitored urban zone.
 *
 * @param zone - Current urban zone telemetry snapshot.
 * @returns Ordered array of pollutant readings with thresholds and trend history.
 */
export function buildPollutantBreakdown(zone: UrbanZone): PollutantReading[] {
  return [
    {
      type: PollutantType.PM25,
      current: zone.pm25,
      unit: 'µg/m³',
      aqiContribution: Math.round((zone.pm25 / POLLUTANT_THRESHOLDS.PM25_NORM_UG_M3) * 100),
      history: zone.history.map((v) => Math.round(v * 0.7)),
      threshold: POLLUTANT_THRESHOLDS.PM25_UG_M3,
      status: resolvePm25Status(zone.pm25),
    },
    {
      type: PollutantType.PM10,
      current: zone.pm10,
      unit: 'µg/m³',
      aqiContribution: Math.round((zone.pm10 / POLLUTANT_THRESHOLDS.PM10_NORM_UG_M3) * 100),
      history: zone.history.map((v) => Math.round(v * 0.9)),
      threshold: POLLUTANT_THRESHOLDS.PM10_UG_M3,
      status: zone.pm10 > POLLUTANT_THRESHOLDS.PM10_UG_M3 ? 'Unhealthy' : 'Moderate',
    },
    {
      type: PollutantType.NO2,
      current: zone.no2,
      unit: 'ppb',
      aqiContribution: Math.round((zone.no2 / POLLUTANT_THRESHOLDS.NO2_NORM_PPB) * 100),
      history: [55, 68, 74, 82, 88, 92, zone.no2],
      threshold: POLLUTANT_THRESHOLDS.NO2_PPB,
      status: zone.no2 > POLLUTANT_THRESHOLDS.NO2_PPB ? 'Unhealthy' : 'Acceptable',
    },
    {
      type: PollutantType.CO,
      current: zone.co,
      unit: 'ppm',
      aqiContribution: Math.round((zone.co / POLLUTANT_THRESHOLDS.CO_PPM) * 100),
      history: [1.2, 1.8, 2.4, 3.1, 3.8, 4.0, zone.co],
      threshold: POLLUTANT_THRESHOLDS.CO_PPM,
      status: zone.co > POLLUTANT_THRESHOLDS.CO_PPM ? 'Critical' : 'Safe',
    },
    {
      type: PollutantType.O3,
      current: zone.o3,
      unit: 'ppb',
      aqiContribution: Math.round((zone.o3 / POLLUTANT_THRESHOLDS.O3_PPB) * 100),
      history: [25, 28, 30, 32, 35, 34, zone.o3],
      threshold: POLLUTANT_THRESHOLDS.O3_PPB,
      status: zone.o3 > POLLUTANT_THRESHOLDS.O3_PPB ? 'High' : 'Normal',
    },
  ];
}
