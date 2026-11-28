// ============================================================
// src/components/Pulse/PulseView.tsx
// Observatory Pulse home view (AqiHero + Bento Grid + ZoneTiles)
// ============================================================

import { memo, type ReactElement } from 'react';
import { useAirAnalytics } from '@/hooks/useAirAnalytics';
import { ZoneTile } from '@/components/ui/ZoneTile';
import { AqiHero } from './AqiHero';
import { CityHeatGrid } from './CityHeatGrid';
import { PollutantTrends } from './PollutantTrends';

/**
 * Primary Pulse observatory view uniting the radial AQI hero, spatial heat grid,
 * pollutant sparkline trends, and monitored urban sector tiles.
 */
export const PulseView = memo(function PulseView(): ReactElement {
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
      <AqiHero
        currentZone={currentZone}
        aqiCategory={aqiCategory}
        aqiStyle={aqiStyle}
        inversionStatus={inversionStatus}
        onSimulateSpike={simulateSmogSpike}
        onSimulateCleanse={simulateCleanDispersion}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <CityHeatGrid
          zones={zones}
          selectedZoneId={selectedZoneId}
          onSelectZone={setSelectedZoneId}
        />
        <PollutantTrends zoneName={currentZone.zoneName} pollutantBreakdown={pollutantBreakdown} />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="font-display text-base font-bold text-[var(--obs-text)]">
          Monitored Urban Sectors ({zones.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {zones.map((zone) => (
            <ZoneTile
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
