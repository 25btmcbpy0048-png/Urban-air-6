// ============================================================
// src/hooks/useAirAnalytics.ts
// Encapsulates air quality telemetry calculations, inversion risk, and history
// Per CODING_CONVENTIONS.md §1 & ARCHITECTURE_PATTERNS.md §2.2
// ============================================================

import { useMemo, useCallback } from 'react';
import { useAppContext } from '@/context/useAppContext';
import {
  calculateAQICategory,
  getAQIColor,
  evaluateInversionRisk,
  buildPollutantBreakdown,
  type InversionRiskResult,
} from '@/lib/compute';
import { AQI_STYLE_BY_CATEGORY, SIMULATION_DELTAS, type AqiStyleToken } from '@/lib/constants';
import { AQICategory, type PollutantReading, type UrbanZone } from '@/types';

export interface AirAnalyticsResult {
  zones: UrbanZone[];
  currentZone: UrbanZone;
  selectedZoneId: string;
  setSelectedZoneId: (id: string) => void;
  aqiCategory: AQICategory;
  aqiColor: string;
  aqiStyle: AqiStyleToken;
  inversionStatus: InversionRiskResult;
  pollutantBreakdown: PollutantReading[];
  simulateSmogSpike: () => void;
  simulateCleanDispersion: () => void;
}

/**
 * Custom hook providing derived AQI analytics, inversion risk, pollutant breakdown,
 * and simulation actions for the active urban zone.
 */
export function useAirAnalytics(): AirAnalyticsResult {
  const { zones, selectedZoneId, selectedZone, setSelectedZoneId, updateZone } = useAppContext();

  const currentZone = useMemo(() => {
    return zones.find((z) => z.zoneId === selectedZoneId) ?? selectedZone;
  }, [zones, selectedZoneId, selectedZone]);

  const aqiCategory = useMemo(() => calculateAQICategory(currentZone.aqi), [currentZone.aqi]);
  const aqiColor = useMemo(() => getAQIColor(currentZone.aqi), [currentZone.aqi]);
  const aqiStyle = useMemo(() => AQI_STYLE_BY_CATEGORY[aqiCategory], [aqiCategory]);

  const inversionStatus = useMemo(() => {
    const upperTemp = currentZone.inversionRisk
      ? currentZone.temperatureC + 3.2
      : currentZone.temperatureC - 2.5;
    return evaluateInversionRisk(currentZone.temperatureC, upperTemp, currentZone.windSpeedKmh);
  }, [currentZone.temperatureC, currentZone.inversionRisk, currentZone.windSpeedKmh]);

  const pollutantBreakdown = useMemo(() => buildPollutantBreakdown(currentZone), [currentZone]);

  const simulateSmogSpike = useCallback(() => {
    const nextAqi = Math.min(
      SIMULATION_DELTAS.MAX_AQI,
      currentZone.aqi + SIMULATION_DELTAS.SMOG_SPIKE_AQI
    );
    updateZone(currentZone.zoneId, {
      aqi: nextAqi,
      pm25: Math.round((currentZone.pm25 + SIMULATION_DELTAS.SMOG_SPIKE_PM25) * 10) / 10,
      inversionRisk: true,
      history: [...currentZone.history.slice(1), nextAqi],
    });
  }, [currentZone, updateZone]);

  const simulateCleanDispersion = useCallback(() => {
    const nextAqi = Math.max(
      SIMULATION_DELTAS.MIN_AQI,
      currentZone.aqi - SIMULATION_DELTAS.CLEANSE_AQI
    );
    updateZone(currentZone.zoneId, {
      aqi: nextAqi,
      pm25: Math.max(
        SIMULATION_DELTAS.MIN_PM25,
        Math.round((currentZone.pm25 - SIMULATION_DELTAS.CLEANSE_PM25) * 10) / 10
      ),
      inversionRisk: false,
      history: [...currentZone.history.slice(1), nextAqi],
    });
  }, [currentZone, updateZone]);

  return {
    zones,
    currentZone,
    selectedZoneId,
    setSelectedZoneId,
    aqiCategory,
    aqiColor,
    aqiStyle,
    inversionStatus,
    pollutantBreakdown,
    simulateSmogSpike,
    simulateCleanDispersion,
  };
}
