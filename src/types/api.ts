// ============================================================
// src/types/api.ts
// Shared client/server HTTP request & response contracts
// ============================================================

import type { DailyRoutinePlan, PersonaProfile } from './routine';
import type { Language, UrbanZone } from './telemetry';

export interface RoutineRequestPayload {
  persona: PersonaProfile;
  zone: UrbanZone;
  language: Language;
}

export interface EmergencyAdvisoryRequestPayload {
  zone: UrbanZone;
  language: Language;
}

export interface EmergencyAdvisoryResponse {
  advisory: string;
}

export interface HealthResponse {
  status: string;
  uptime: number;
  timestamp: number;
  cacheEntries: number;
}

export type RoutineResponse = DailyRoutinePlan;
