// ============================================================
// src/hooks/useExposureRouting.ts
// Dijkstra pathfinder & multi-modal exposure comparison hook
// Per CODING_CONVENTIONS.md §1 & ARCHITECTURE_PATTERNS.md §2.2
// ============================================================

import { useState, useMemo, useCallback } from 'react';
import { useAppContext } from '@/context/useAppContext';
import {
  dijkstraLowestExposure,
  calculateCommuteMetrics,
  type DijkstraResult,
} from '@/lib/compute';
import { TRANSIT_NODES, TRANSIT_GRAPH, DEFAULT_ROUTE_DISTANCE_KM } from '@/lib/constants';
import { TransitMode, type TransitNode, type TransitRouteComparison } from '@/types';

const ALL_TRANSIT_MODES: readonly TransitMode[] = [
  TransitMode.Metro,
  TransitMode.ElectricBus,
  TransitMode.DieselBus,
  TransitMode.Cycling,
  TransitMode.Walking,
  TransitMode.EV,
  TransitMode.GasCar,
];

function resolvePathNodes(pathIds: string[] | undefined): TransitNode[] {
  if (!pathIds) return [];
  return pathIds.map(
    (nodeId) =>
      TRANSIT_NODES.find((n) => n.id === nodeId) ?? {
        id: nodeId,
        name: nodeId,
        zoneId: '',
        isMetro: false,
        isCleanCorridor: false,
      }
  );
}

export interface ExposureRoutingResult {
  nodes: TransitNode[];
  originId: string;
  destinationId: string;
  originNode: TransitNode | undefined;
  destNode: TransitNode | undefined;
  setOrigin: (id: string) => void;
  setDestination: (id: string) => void;
  lowestExposureResult: DijkstraResult | null;
  pathNodes: TransitNode[];
  routeDistanceKm: number;
  modalComparisons: TransitRouteComparison[];
}

/**
 * Custom hook for computing lowest-exposure Dijkstra transit routes and multi-modal dose comparisons.
 */
export function useExposureRouting(): ExposureRoutingResult {
  const { selectedZone } = useAppContext();
  const [originId, setOriginId] = useState<string>('N-HOME');
  const [destinationId, setDestinationId] = useState<string>('N-WORK');

  const originNode = useMemo(
    () => TRANSIT_NODES.find((n) => n.id === originId) ?? TRANSIT_NODES[0],
    [originId]
  );

  const destNode = useMemo(
    () =>
      TRANSIT_NODES.find((n) => n.id === destinationId) ?? TRANSIT_NODES[TRANSIT_NODES.length - 1],
    [destinationId]
  );

  const lowestExposureResult = useMemo(
    () => dijkstraLowestExposure(TRANSIT_GRAPH, originId, destinationId),
    [originId, destinationId]
  );

  const pathNodes = useMemo(
    () => resolvePathNodes(lowestExposureResult?.path),
    [lowestExposureResult]
  );

  const routeDistanceKm = lowestExposureResult?.totalDistance ?? DEFAULT_ROUTE_DISTANCE_KM;

  const modalComparisons = useMemo(
    () =>
      ALL_TRANSIT_MODES.map((mode) =>
        calculateCommuteMetrics(routeDistanceKm, mode, selectedZone.aqi)
      ),
    [routeDistanceKm, selectedZone.aqi]
  );

  const setOrigin = useCallback((id: string) => setOriginId(id), []);
  const setDestination = useCallback((id: string) => setDestinationId(id), []);

  return {
    nodes: TRANSIT_NODES,
    originId,
    destinationId,
    originNode,
    destNode,
    setOrigin,
    setDestination,
    lowestExposureResult,
    pathNodes,
    routeDistanceKm,
    modalComparisons,
  };
}
