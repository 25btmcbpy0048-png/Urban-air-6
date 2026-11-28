// ============================================================
// src/context/appContextReducers.ts
// Pure immutable state transition helpers for AppContextProvider
// ============================================================

import type { CommunityPledge, IAQRoomConfig, UrbanZone } from '@/types';

/** Returns a new zones array with the matching zone updated and timestamped. */
export function applyZoneUpdate(
  zones: UrbanZone[],
  zoneId: string,
  updates: Partial<UrbanZone>
): UrbanZone[] {
  return zones.map((z) =>
    z.zoneId === zoneId ? { ...z, ...updates, lastUpdated: Date.now() } : z
  );
}

/** Returns a new rooms array with the matching room configuration updated. */
export function applyRoomUpdate(
  rooms: IAQRoomConfig[],
  roomId: string,
  updates: Partial<IAQRoomConfig>
): IAQRoomConfig[] {
  return rooms.map((r) => (r.roomId === roomId ? { ...r, ...updates } : r));
}

/** Toggles a user's pledge status and updates participant count without going below zero. */
export function applyPledgeToggle(pledges: CommunityPledge[], pledgeId: string): CommunityPledge[] {
  return pledges.map((p) => {
    if (p.id !== pledgeId) return p;
    const userPledged = !p.userPledged;
    return {
      ...p,
      userPledged,
      currentParticipants: userPledged
        ? p.currentParticipants + 1
        : Math.max(0, p.currentParticipants - 1),
    };
  });
}
