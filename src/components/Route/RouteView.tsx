// ============================================================
// src/components/Route/RouteView.tsx
// Dijkstra lowest-exposure pathfinder with SVG city graph & mode comparison
// ============================================================

import { memo, type ReactElement } from 'react';
import { useExposureRouting } from '@/hooks/useExposureRouting';
import { Stat } from '@/components/ui/Stat';
import { ModeCompare } from './ModeCompare';

const GRAPH_COORDS: Record<string, { x: number; y: number }> = {
  'N-HOME': { x: 40, y: 120 },
  'N-PARK': { x: 150, y: 48 },
  'N-METRO-HUB': { x: 250, y: 120 },
  'N-SCHOOL': { x: 355, y: 55 },
  'N-HIGHWAY': { x: 250, y: 190 },
  'N-WORK': { x: 460, y: 120 },
};

/**
 * Low-exposure commute route optimizer displaying waypoint selectors,
 * animated Dijkstra SVG path graph, and ranked modal exposure table.
 */
export const RouteView = memo(function RouteView(): ReactElement {
  const {
    nodes,
    originId,
    destinationId,
    setOrigin,
    setDestination,
    lowestExposureResult,
    pathNodes,
    routeDistanceKm,
    modalComparisons,
  } = useExposureRouting();

  const polylinePoints = pathNodes
    .map((n) => {
      const pt = GRAPH_COORDS[n.id];
      return pt ? `${pt.x},${pt.y}` : null;
    })
    .filter((p): p is string => p !== null)
    .join(' ');

  return (
    <section
      aria-label="Low-Emission Transit and Commute Exposure Planner"
      className="flex flex-col gap-6 fade-in"
    >
      <div className="obs-panel p-6 flex flex-col gap-5">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[var(--obs-text)]">
            Low-Exposure Commute & Transit Path Optimizer
          </h2>
          <p className="text-xs text-[var(--obs-text-muted)] mt-1">
            Dijkstra graph routing minimizing cumulative PM2.5 exposure across urban corridors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="origin-select"
              className="text-xs font-semibold text-[var(--obs-text-muted)]"
            >
              Commute Origin Waypoint:
            </label>
            <select
              id="origin-select"
              value={originId}
              onChange={(e) => setOrigin(e.target.value)}
              className="obs-subpanel min-h-[44px] px-3 py-2 text-xs text-[var(--obs-text)] cursor-pointer"
            >
              {nodes.map((node) => (
                <option key={node.id} value={node.id} className="bg-[var(--obs-surface)]">
                  {node.name} {node.isCleanCorridor ? '(Clean Corridor)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="destination-select"
              className="text-xs font-semibold text-[var(--obs-text-muted)]"
            >
              Destination Waypoint:
            </label>
            <select
              id="destination-select"
              value={destinationId}
              onChange={(e) => setDestination(e.target.value)}
              className="obs-subpanel min-h-[44px] px-3 py-2 text-xs text-[var(--obs-text)] cursor-pointer"
            >
              {nodes.map((node) => (
                <option key={node.id} value={node.id} className="bg-[var(--obs-surface)]">
                  {node.name} {node.isMetro ? '(Metro Link)' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stylized City Graph SVG + .sr-only Twin */}
        <div className="obs-subpanel p-4">
          <span className="sr-only">
            Optimal lowest-exposure path: {pathNodes.map((n) => n.name).join(' to ')}. Total
            distance {routeDistanceKm} kilometers.
          </span>
          <svg
            viewBox="0 0 500 230"
            className="w-full max-h-[210px]"
            aria-hidden="true"
            role="presentation"
          >
            {polylinePoints && (
              <polyline
                points={polylinePoints}
                fill="none"
                stroke="var(--obs-breath)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {nodes.map((node) => {
              const pt = GRAPH_COORDS[node.id] ?? { x: 250, y: 120 };
              const inPath = pathNodes.some((p) => p.id === node.id);
              return (
                <g key={node.id}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={inPath ? 8 : 5.5}
                    fill={inPath ? 'var(--obs-breath)' : 'var(--obs-surface)'}
                    stroke={inPath ? 'var(--obs-breath)' : 'var(--obs-border-strong)'}
                    strokeWidth="2"
                  />
                  <text
                    x={pt.x}
                    y={pt.y + 20}
                    textAnchor="middle"
                    fill="var(--obs-text-muted)"
                    fontSize="10"
                    className="font-mono-num"
                  >
                    {node.id.replace('N-', '')}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Stat
            label="Optimal Route Distance"
            value={routeDistanceKm}
            unit="km"
            accentClass="text-[var(--obs-breath)]"
          />
          <Stat
            label="Cumulative Exposure Index"
            value={lowestExposureResult?.totalExposure ?? 'N/A'}
            note="Weighted by corridor pollution multiplier."
          />
          <Stat
            label="Path Waypoints"
            value={pathNodes.length}
            unit="nodes"
            note={pathNodes.map((n) => n.id.replace('N-', '')).join(' → ')}
          />
        </div>
      </div>

      <ModeCompare comparisons={modalComparisons} />
    </section>
  );
});
