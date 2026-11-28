// ============================================================
// src/services/apiService.ts
// Frontend API client communicating with backend Express routes
// Per ARCHITECTURE_PATTERNS.md §1 & SECURITY_STANDARDS.md §1
// ============================================================

import type {
  DailyRoutinePlan,
  EmergencyAdvisoryResponse,
  HealthResponse,
  Language,
  RoutineRequestPayload,
  UrbanZone,
} from '@/types';

/**
 * Typed HTTP client error raised when backend API endpoints return non-2xx responses.
 */
export class ApiClientError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = 'ApiClientError';
    this.statusCode = statusCode;
  }
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string) || '';

async function parseErrorMessage(res: Response, fallback: string): Promise<string> {
  try {
    const body = (await res.json()) as { error?: string };
    return body.error || fallback;
  } catch {
    return fallback;
  }
}

/**
 * Typed frontend HTTP client for AeroGuard AI backend endpoints.
 */
export const apiService = {
  /** Fetches backend health and cache telemetry. */
  async fetchHealth(): Promise<HealthResponse> {
    const res = await fetch(`${API_BASE}/api/health`);
    if (!res.ok) {
      throw new ApiClientError(`Health check failed with status ${res.status}`, res.status);
    }
    return (await res.json()) as HealthResponse;
  },

  /** Requests a personalized AI (or heuristic fallback) daily smog-defense routine. */
  async generateDailyRoutine(payload: RoutineRequestPayload): Promise<DailyRoutinePlan> {
    const res = await fetch(`${API_BASE}/api/routine-insights`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const msg = await parseErrorMessage(res, `HTTP ${res.status} failed to generate routine`);
      throw new ApiClientError(msg, res.status);
    }

    return (await res.json()) as DailyRoutinePlan;
  },

  /** Requests a localized emergency smog broadcast advisory for the active zone. */
  async generateEmergencyAdvisory(zone: UrbanZone, language: Language): Promise<string> {
    const res = await fetch(`${API_BASE}/api/emergency-advisory`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ zone, language }),
    });

    if (!res.ok) {
      const msg = await parseErrorMessage(res, `HTTP ${res.status} failed to generate advisory`);
      throw new ApiClientError(msg, res.status);
    }

    const data = (await res.json()) as EmergencyAdvisoryResponse;
    return data.advisory;
  },
};
