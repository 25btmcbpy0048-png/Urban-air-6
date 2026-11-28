// ============================================================
// server/validators.ts
// Strict boundary type guards and input sanitization
// ============================================================

/** Type guard verifying that a value is a non-null plain object record. */
export function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/** Type guard verifying that a value is a finite number. */
export function isFiniteNumber(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}

/**
 * Strips ASCII control characters, trims whitespace, and truncates to `maxLen`.
 *
 * @param text - Untrusted input value.
 * @param maxLen - Maximum output string length (default 2000).
 * @returns Sanitized string, or empty string if input is not a string.
 */
export function sanitizeText(text: unknown, maxLen = 2000): string {
  if (typeof text !== 'string') return '';
  const controlCharPattern = new RegExp(
    '[' + String.fromCharCode(0) + '-' + String.fromCharCode(31) + ']',
    'g'
  );
  return text.replace(controlCharPattern, '').trim().slice(0, maxLen);
}

export interface ValidatedZone {
  zoneId: string;
  zoneName: string;
  aqi: number;
  pm25: number;
  pm10: number;
  no2: number;
  temperatureC: number;
  windSpeedKmh: number;
  inversionRisk: boolean;
}

/**
 * Runtime type guard validating urban zone telemetry payloads and physical bounds.
 */
export function validateZone(z: unknown): z is ValidatedZone {
  if (!isRecord(z)) return false;

  if (typeof z.zoneId !== 'string' || z.zoneId.length === 0 || z.zoneId.length > 50) return false;
  if (typeof z.zoneName !== 'string' || z.zoneName.length === 0 || z.zoneName.length > 100)
    return false;
  if (!isFiniteNumber(z.aqi) || z.aqi < 0 || z.aqi > 2000) return false;
  if (!isFiniteNumber(z.pm25) || z.pm25 < 0 || z.pm25 > 2000) return false;
  if (!isFiniteNumber(z.pm10) || z.pm10 < 0 || z.pm10 > 2000) return false;
  if (!isFiniteNumber(z.no2) || z.no2 < 0 || z.no2 > 1000) return false;
  if (!isFiniteNumber(z.temperatureC) || z.temperatureC < -50 || z.temperatureC > 60) return false;
  if (!isFiniteNumber(z.windSpeedKmh) || z.windSpeedKmh < 0 || z.windSpeedKmh > 250) return false;

  return true;
}

export interface ValidatedPersona {
  id: string;
  name: string;
  subCategory: string;
  sensitivityLevel: string;
  preferredStartHour: number;
  preferredEndHour: number;
}

/**
 * Runtime type guard validating persona profile payloads.
 */
export function validatePersona(p: unknown): p is ValidatedPersona {
  if (!isRecord(p)) return false;

  if (typeof p.id !== 'string' || p.id.length === 0 || p.id.length > 50) return false;
  if (typeof p.name !== 'string' || p.name.length === 0 || p.name.length > 100) return false;
  if (typeof p.subCategory !== 'string' || p.subCategory.length === 0) return false;
  if (
    !isFiniteNumber(p.preferredStartHour) ||
    p.preferredStartHour < 0 ||
    p.preferredStartHour > 23
  ) {
    return false;
  }
  if (!isFiniteNumber(p.preferredEndHour) || p.preferredEndHour < 0 || p.preferredEndHour > 23) {
    return false;
  }

  return true;
}

export interface ValidatedRoutineBody {
  persona: ValidatedPersona;
  zone: ValidatedZone;
  language?: unknown;
}

/**
 * Runtime type guard for `POST /api/routine-insights` request bodies.
 */
export function validateRoutineBody(body: unknown): body is ValidatedRoutineBody {
  if (!isRecord(body)) return false;
  return validateZone(body.zone) && validatePersona(body.persona);
}

export interface ValidatedAdvisoryBody {
  zone: ValidatedZone;
  language?: unknown;
}

/**
 * Runtime type guard for `POST /api/emergency-advisory` request bodies.
 */
export function validateAdvisoryBody(body: unknown): body is ValidatedAdvisoryBody {
  if (!isRecord(body)) return false;
  return validateZone(body.zone);
}
