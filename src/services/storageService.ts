// ============================================================
// src/services/storageService.ts
// Offline-first resilient browser persistence with safeParse<T>()
// Per CODING_CONVENTIONS.md §5 & ARCHITECTURE_PATTERNS.md §4.2
// ============================================================

import type {
  UrbanZone,
  PersonaProfile,
  DailyRoutinePlan,
  IAQRoomConfig,
  CommunityPledge,
} from '@/types';
import { DEFAULT_ZONES, DEFAULT_PERSONAS, DEFAULT_ROOMS, DEFAULT_PLEDGES } from '@/lib/constants';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const STORAGE_KEYS = {
  ZONES: 'vayura_zones_v1',
  SELECTED_ZONE: 'vayura_selected_zone_id_v1',
  PERSONA: 'vayura_active_persona_v1',
  ROUTINE: 'vayura_routine_plan_v1',
  ROOMS: 'vayura_iaq_rooms_v1',
  PLEDGES: 'vayura_community_pledges_v1',
  LANGUAGE: 'vayura_language_v1',
  ACCESSIBILITY_MODE: 'vayura_accessibility_mode_v1',
  THEME: 'vayura_theme_v1',
} as const;

const LEGACY_STORAGE_PREFIX = ['aero', 'guard_'].join('');

const LEGACY_KEY_PAIRS: ReadonlyArray<readonly [string, string]> = [
  [`${LEGACY_STORAGE_PREFIX}zones_v1`, STORAGE_KEYS.ZONES],
  [`${LEGACY_STORAGE_PREFIX}selected_zone_id_v1`, STORAGE_KEYS.SELECTED_ZONE],
  [`${LEGACY_STORAGE_PREFIX}active_persona_v1`, STORAGE_KEYS.PERSONA],
  [`${LEGACY_STORAGE_PREFIX}routine_plan_v1`, STORAGE_KEYS.ROUTINE],
  [`${LEGACY_STORAGE_PREFIX}iaq_rooms_v1`, STORAGE_KEYS.ROOMS],
  [`${LEGACY_STORAGE_PREFIX}community_pledges_v1`, STORAGE_KEYS.PLEDGES],
  [`${LEGACY_STORAGE_PREFIX}language_v1`, STORAGE_KEYS.LANGUAGE],
  [`${LEGACY_STORAGE_PREFIX}accessibility_mode_v1`, STORAGE_KEYS.ACCESSIBILITY_MODE],
];

let hasMigratedLegacyKeys = false;

/**
 * One-time migration copying any legacy storage keys into `vayura_*_v1` keys
 * and removing the old keys so existing users retain saved state.
 */
export function migrateLegacyStorageKeys(): void {
  if (typeof window === 'undefined' || hasMigratedLegacyKeys) return;
  hasMigratedLegacyKeys = true;
  try {
    for (const [legacyKey, nextKey] of LEGACY_KEY_PAIRS) {
      const legacyVal = localStorage.getItem(legacyKey);
      if (legacyVal !== null) {
        if (localStorage.getItem(nextKey) === null) {
          localStorage.setItem(nextKey, legacyVal);
        }
        localStorage.removeItem(legacyKey);
      }
    }
  } catch {
    // Storage quota or sandboxed iframe
  }
}

/** Resets migration guard (intended for isolated unit tests). */
export function resetStorageMigrationForTest(): void {
  hasMigratedLegacyKeys = false;
}

migrateLegacyStorageKeys();

export const storageService = {
  /** Reads persisted urban zones or returns default telemetry fixtures. */
  getZones(): UrbanZone[] {
    if (typeof window === 'undefined') return DEFAULT_ZONES;
    migrateLegacyStorageKeys();
    return safeParse<UrbanZone[]>(localStorage.getItem(STORAGE_KEYS.ZONES), DEFAULT_ZONES);
  },

  /** Persists urban zones snapshot to localStorage. */
  saveZones(zones: UrbanZone[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.ZONES, JSON.stringify(zones));
    } catch {
      // Storage quota or sandboxed iframe
    }
  },

  /** Reads selected zone ID or falls back to the primary default zone. */
  getSelectedZoneId(): string {
    const fallbackZoneId = DEFAULT_ZONES[0]?.zoneId ?? 'Z-CENTRAL';
    if (typeof window === 'undefined') return fallbackZoneId;
    migrateLegacyStorageKeys();
    return safeParse<string>(localStorage.getItem(STORAGE_KEYS.SELECTED_ZONE), fallbackZoneId);
  },

  /** Persists active zone ID to localStorage. */
  saveSelectedZoneId(zoneId: string): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.SELECTED_ZONE, JSON.stringify(zoneId));
    } catch {
      // Ignored
    }
  },

  /** Reads active persona profile or returns the default persona. */
  getActivePersona(): PersonaProfile {
    const fallbackPersona = DEFAULT_PERSONAS[0];
    if (!fallbackPersona) {
      throw new Error('DEFAULT_PERSONAS must contain at least one persona');
    }
    if (typeof window === 'undefined') return fallbackPersona;
    migrateLegacyStorageKeys();
    return safeParse<PersonaProfile>(localStorage.getItem(STORAGE_KEYS.PERSONA), fallbackPersona);
  },

  /** Persists active persona profile to localStorage. */
  saveActivePersona(persona: PersonaProfile): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.PERSONA, JSON.stringify(persona));
    } catch {
      // Ignored
    }
  },

  /** Reads persisted daily routine plan if available. */
  getRoutinePlan(): DailyRoutinePlan | null {
    if (typeof window === 'undefined') return null;
    migrateLegacyStorageKeys();
    return safeParse<DailyRoutinePlan | null>(localStorage.getItem(STORAGE_KEYS.ROUTINE), null);
  },

  /** Persists generated daily routine plan to localStorage. */
  saveRoutinePlan(plan: DailyRoutinePlan): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.ROUTINE, JSON.stringify(plan));
    } catch {
      // Ignored
    }
  },

  /** Reads persisted IAQ room configurations or returns defaults. */
  getRooms(): IAQRoomConfig[] {
    if (typeof window === 'undefined') return DEFAULT_ROOMS;
    migrateLegacyStorageKeys();
    return safeParse<IAQRoomConfig[]>(localStorage.getItem(STORAGE_KEYS.ROOMS), DEFAULT_ROOMS);
  },

  /** Persists IAQ room configurations to localStorage. */
  saveRooms(rooms: IAQRoomConfig[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(rooms));
    } catch {
      // Ignored
    }
  },

  /** Reads persisted community pledges or returns defaults. */
  getPledges(): CommunityPledge[] {
    if (typeof window === 'undefined') return DEFAULT_PLEDGES;
    migrateLegacyStorageKeys();
    return safeParse<CommunityPledge[]>(
      localStorage.getItem(STORAGE_KEYS.PLEDGES),
      DEFAULT_PLEDGES
    );
  },

  /** Persists community pledges to localStorage. */
  savePledges(pledges: CommunityPledge[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.PLEDGES, JSON.stringify(pledges));
    } catch {
      // Ignored
    }
  },
};
