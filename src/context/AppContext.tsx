// ============================================================
// src/context/AppContext.tsx
// Cross-cutting global state management (Auth, Language, Zones, Tabs)
// Per CODING_CONVENTIONS.md §1 & ARCHITECTURE_PATTERNS.md §2.1
// ============================================================

import { useState, useCallback, useMemo, type ReactElement, type ReactNode } from 'react';
import {
  TabId,
  Language,
  AccessibilityMode,
  type UrbanZone,
  type PersonaProfile,
  type DailyRoutinePlan,
  type IAQRoomConfig,
  type CommunityPledge,
  type CommunityAlert,
} from '@/types';
import { DEFAULT_ZONES, DEFAULT_PERSONAS, DEFAULT_ALERTS } from '@/lib/constants';
import { storageService } from '@/services/storageService';
import { AppContext } from './appContextObject';
import { applyPledgeToggle, applyRoomUpdate, applyZoneUpdate } from './appContextReducers';
import type { AppContextValue } from './types';

/**
 * Root React context provider managing AeroGuard AI telemetry, preferences,
 * routine plans, IAQ rooms, and community pledges.
 */
export function AppContextProvider({ children }: { children: ReactNode }): ReactElement {
  const [activeTab, setActiveTab] = useState<TabId>(TabId.Dashboard);
  const [zones, setZones] = useState<UrbanZone[]>(() => storageService.getZones());
  const [selectedZoneId, setSelectedZoneIdState] = useState<string>(() =>
    storageService.getSelectedZoneId()
  );
  const [activePersona, setActivePersonaState] = useState<PersonaProfile>(() =>
    storageService.getActivePersona()
  );
  const [language, setLanguageState] = useState<Language>(Language.English);
  const [accessibilityMode, setAccessibilityMode] = useState<AccessibilityMode>(
    AccessibilityMode.Standard
  );
  const [routinePlan, setRoutinePlanState] = useState<DailyRoutinePlan | null>(() =>
    storageService.getRoutinePlan()
  );
  const [rooms, setRooms] = useState<IAQRoomConfig[]>(() => storageService.getRooms());
  const [pledges, setPledges] = useState<CommunityPledge[]>(() => storageService.getPledges());
  const [alerts, setAlerts] = useState<CommunityAlert[]>(DEFAULT_ALERTS);
  const [globalBanner, setGlobalBanner] = useState<string | null>(null);

  const selectedZone = useMemo<UrbanZone>(() => {
    const found = zones.find((z) => z.zoneId === selectedZoneId) ?? zones[0] ?? DEFAULT_ZONES[0];
    if (!found) throw new Error('At least one UrbanZone must be configured');
    return found;
  }, [zones, selectedZoneId]);

  const setSelectedZoneId = useCallback((id: string) => {
    setSelectedZoneIdState(id);
    storageService.saveSelectedZoneId(id);
  }, []);

  const updateZone = useCallback((zoneId: string, updates: Partial<UrbanZone>) => {
    setZones((prev) => {
      const next = applyZoneUpdate(prev, zoneId, updates);
      storageService.saveZones(next);
      return next;
    });
  }, []);

  const setActivePersona = useCallback((persona: PersonaProfile) => {
    setActivePersonaState(persona);
    storageService.saveActivePersona(persona);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('dir', lang === Language.Arabic ? 'rtl' : 'ltr');
      document.documentElement.setAttribute('lang', lang);
    }
  }, []);

  const setRoutinePlan = useCallback((plan: DailyRoutinePlan | null) => {
    setRoutinePlanState(plan);
    if (plan) storageService.saveRoutinePlan(plan);
  }, []);

  const updateRoom = useCallback((roomId: string, updates: Partial<IAQRoomConfig>) => {
    setRooms((prev) => {
      const next = applyRoomUpdate(prev, roomId, updates);
      storageService.saveRooms(next);
      return next;
    });
  }, []);

  const togglePledge = useCallback((pledgeId: string) => {
    setPledges((prev) => {
      const next = applyPledgeToggle(prev, pledgeId);
      storageService.savePledges(next);
      return next;
    });
  }, []);

  const dismissAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      activeTab,
      setActiveTab,
      zones,
      selectedZoneId,
      selectedZone,
      setSelectedZoneId,
      updateZone,
      personas: DEFAULT_PERSONAS,
      activePersona,
      setActivePersona,
      language,
      setLanguage,
      accessibilityMode,
      setAccessibilityMode,
      routinePlan,
      setRoutinePlan,
      rooms,
      updateRoom,
      pledges,
      togglePledge,
      alerts,
      dismissAlert,
      globalBanner,
      setGlobalBanner,
    }),
    [
      activeTab,
      zones,
      selectedZoneId,
      selectedZone,
      setSelectedZoneId,
      updateZone,
      activePersona,
      setActivePersona,
      language,
      setLanguage,
      accessibilityMode,
      routinePlan,
      setRoutinePlan,
      rooms,
      updateRoom,
      pledges,
      togglePledge,
      alerts,
      dismissAlert,
      globalBanner,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
