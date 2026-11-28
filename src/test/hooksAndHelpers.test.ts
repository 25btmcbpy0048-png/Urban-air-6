// ============================================================
// src/test/hooksAndHelpers.test.ts
// Unit tests for extracted helpers, context reducers, ApiClientError, and useAirAnalytics
// ============================================================

import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import React, { type ReactNode } from 'react';
import { buildPollutantBreakdown } from '@/lib/compute';
import { DEFAULT_PLEDGES, DEFAULT_ROOMS, DEFAULT_ZONES } from '@/lib/constants';
import { applyPledgeToggle, applyRoomUpdate, applyZoneUpdate } from '@/context/appContextReducers';
import { AppContextProvider } from '@/context/AppContext';
import { useAirAnalytics } from '@/hooks/useAirAnalytics';
import { ApiClientError } from '@/services/apiService';
import { PollutantType } from '@/types';

const wrapper = ({ children }: { children: ReactNode }) =>
  React.createElement(AppContextProvider, null, children);

describe('buildPollutantBreakdown', () => {
  it('builds 5 pollutant readings with threshold-aware statuses', () => {
    const baseZone = DEFAULT_ZONES[0];
    if (!baseZone) throw new Error('Expected default zone');

    const readings = buildPollutantBreakdown(baseZone);
    expect(readings).toHaveLength(5);
    expect(readings.map((r) => r.type)).toEqual([
      PollutantType.PM25,
      PollutantType.PM10,
      PollutantType.NO2,
      PollutantType.CO,
      PollutantType.O3,
    ]);

    const cleanReadings = buildPollutantBreakdown({
      ...baseZone,
      pm25: 12,
      pm10: 40,
      no2: 20,
      co: 1.5,
      o3: 30,
    });
    expect(cleanReadings[0]?.status).toBe('Good');
    expect(cleanReadings[3]?.status).toBe('Safe');
    expect(cleanReadings[4]?.status).toBe('Normal');
  });
});

describe('appContextReducers', () => {
  it('updates matching zone and room immutably', () => {
    const firstZone = DEFAULT_ZONES[0];
    const firstRoom = DEFAULT_ROOMS[0];
    if (!firstZone || !firstRoom) throw new Error('Expected default zone and room');

    const updatedZones = applyZoneUpdate(DEFAULT_ZONES, firstZone.zoneId, { aqi: 99 });
    expect(updatedZones[0]?.aqi).toBe(99);
    expect(DEFAULT_ZONES[0]?.aqi).not.toBe(99);

    const updatedRooms = applyRoomUpdate(DEFAULT_ROOMS, firstRoom.roomId, { areaSqMeters: 42 });
    expect(updatedRooms[0]?.areaSqMeters).toBe(42);
    expect(DEFAULT_ROOMS[0]?.areaSqMeters).not.toBe(42);
  });

  it('toggles pledge status and clamps participant count at zero', () => {
    const firstPledge = DEFAULT_PLEDGES[0];
    if (!firstPledge) throw new Error('Expected default pledge');

    const pledgedOnce = applyPledgeToggle(
      [{ ...firstPledge, userPledged: true, currentParticipants: 0 }],
      firstPledge.id
    );
    expect(pledgedOnce[0]?.userPledged).toBe(false);
    expect(pledgedOnce[0]?.currentParticipants).toBe(0);
  });
});

describe('useAirAnalytics hook', () => {
  it('simulates smog spike and clean dispersion with bounded AQI values', () => {
    const { result } = renderHook(() => useAirAnalytics(), { wrapper });
    const initialAqi = result.current.currentZone.aqi;

    act(() => {
      result.current.simulateSmogSpike();
    });
    expect(result.current.currentZone.aqi).toBeGreaterThanOrEqual(initialAqi);
    expect(result.current.currentZone.inversionRisk).toBe(true);

    act(() => {
      result.current.simulateCleanDispersion();
    });
    expect(result.current.currentZone.inversionRisk).toBe(false);
    expect(result.current.pollutantBreakdown).toHaveLength(5);
  });
});

describe('ApiClientError', () => {
  it('captures statusCode and message', () => {
    const err = new ApiClientError('Gateway timeout', 504);
    expect(err.name).toBe('ApiClientError');
    expect(err.statusCode).toBe(504);
    expect(err.message).toBe('Gateway timeout');
  });
});
