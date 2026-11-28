// ============================================================
// src/components/Dashboard/AirTelemetryDashboard.tsx
// Hyperlocal AQI telemetry, custom SVG heatmap, and pollutant sparklines
// Per ACCESSIBILITY.md §3 (Twin Representation) & EFFICIENCY.md §3
// ============================================================

import { memo } from 'react';
import { useAirAnalytics } from '@/hooks/useAirAnalytics';
import { ZoneCard } from '@/components/shared/ZoneCard';
import { SmogHeatmap } from './SmogHeatmap';
import { TelemetryHeroBanner } from './TelemetryHeroBanner';
import { PollutantSparklinePanel } from './PollutantSparklinePanel';

/**
 * Primary hyperlocal AQI telemetry dashboard combining hero KPIs, spatial SVG heatmap,
 * pollutant sparkline trends, and urban sector selector cards.
 */
export const AirTelemetryDashboard = memo(function AirTelemetryDashboard() {
  const {
    zones,
    currentZone,
    selectedZoneId,
    setSelectedZoneId,
    aqiCategory,
    aqiStyle,
    inversionStatus,
    pollutantBreakdown,
    simulateSmogSpike,
    simulateCleanDispersion,
  } = useAirAnalytics();

  return (
    <section
      aria-label="Hyperlocal AQI Telemetry Dashboard"
      className="flex flex-col gap-6 fade-in"
    >
      <TelemetryHeroBanner
        currentZone={currentZone}
        aqiCategory={aqiCategory}
        aqiStyle={aqiStyle}
        inversionStatus={inversionStatus}
        onSimulateSpike={simulateSmogSpike}
        onSimulateCleanse={simulateCleanDispersion}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <SmogHeatmap
          zones={zones}
          selectedZoneId={selectedZoneId}
          onSelectZone={setSelectedZoneId}
        />
        <PollutantSparklinePanel
          zoneName={currentZone.zoneName}
          pollutantBreakdown={pollutantBreakdown}
        />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <span aria-hidden="true">🏙️</span> Monitored Urban Sectors ({zones.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {zones.map((zone) => (
            <ZoneCard
              key={zone.zoneId}
              zone={zone}
              isSelected={zone.zoneId === selectedZoneId}
              onSelect={setSelectedZoneId}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
