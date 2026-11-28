// ============================================================
// src/test/serverModules.test.ts
// Unit tests for server/logger, server/validators, server/errors, and safeErrorHandler
// ============================================================

import { describe, it, expect, vi, afterEach } from 'vitest';
import type { Request, Response, NextFunction } from 'express';
import { logger } from '../../server/logger';
import { AppError } from '../../server/errors';
import { safeErrorHandler } from '../../server/middleware';
import {
  isRecord,
  isFiniteNumber,
  sanitizeText,
  validateZone,
  validatePersona,
  validateRoutineBody,
  validateAdvisoryBody,
} from '../../server/validators';
import { DEFAULT_PERSONAS, DEFAULT_ZONES } from '@/lib/constants';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('server/logger', () => {
  it('emits structured JSON entries with ISO timestamp and context for info/warn/error', () => {
    const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const infoEntry = logger.info('Server started', { port: 3001 });
    expect(infoEntry.level).toBe('info');
    expect(infoEntry.message).toBe('Server started');
    expect(infoEntry.context).toEqual({ port: 3001 });
    expect(Number.isNaN(Date.parse(infoEntry.timestamp))).toBe(false);
    expect(infoSpy).toHaveBeenCalledTimes(1);

    const warnEntry = logger.warn('Fallback triggered', { reason: 'timeout' });
    expect(warnEntry.level).toBe('warn');
    expect(warnSpy).toHaveBeenCalledTimes(1);

    const errorEntry = logger.error('Unhandled failure', new Error('boom'));
    expect(errorEntry.level).toBe('error');
    expect(errorEntry.context).toEqual({ reason: 'boom' });
    expect(errorSpy).toHaveBeenCalledTimes(1);
  });

  it('handles non-Error values safely without leaking stack traces', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const strEntry = logger.error('String failure', 'bad-input');
    expect(strEntry.context).toEqual({ reason: 'bad-input' });

    const unknownEntry = logger.error('Unknown failure', { nested: true });
    expect(unknownEntry.context).toEqual({ reason: 'Unknown error' });
  });
});

describe('server/validators', () => {
  it('validates plain object records and finite numbers', () => {
    expect(isRecord({ a: 1 })).toBe(true);
    expect(isRecord(null)).toBe(false);
    expect(isRecord([])).toBe(false);
    expect(isFiniteNumber(42)).toBe(true);
    expect(isFiniteNumber(NaN)).toBe(false);
    expect(isFiniteNumber(Infinity)).toBe(false);
  });

  it('sanitizes control characters and enforces maxLen', () => {
    expect(sanitizeText('  hello\x00world\x1F  ', 5)).toBe('hello');
    expect(sanitizeText(12345)).toBe('');
  });

  it('validates zones, personas, and request bodies on happy and failure paths', () => {
    const validZone = DEFAULT_ZONES[0];
    const validPersona = DEFAULT_PERSONAS[0];
    if (!validZone || !validPersona) {
      throw new Error('Default zone and persona fixtures are required');
    }

    expect(validateZone(validZone)).toBe(true);
    expect(validateZone({ ...validZone, aqi: 2500 })).toBe(false);
    expect(validateZone({ ...validZone, zoneId: '' })).toBe(false);

    expect(validatePersona(validPersona)).toBe(true);
    expect(validatePersona({ ...validPersona, preferredStartHour: 24 })).toBe(false);

    expect(validateRoutineBody({ zone: validZone, persona: validPersona })).toBe(true);
    expect(validateRoutineBody({ zone: validZone })).toBe(false);
    expect(validateAdvisoryBody({ zone: validZone })).toBe(true);
    expect(validateAdvisoryBody(null)).toBe(false);
  });
});

describe('AppError and safeErrorHandler', () => {
  it('returns operational AppError status and code without leaking stack traces', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const jsonMock = vi.fn();
    const statusMock = vi.fn().mockReturnValue({ json: jsonMock });
    const res = { status: statusMock } as unknown as Response;
    const req = {} as Request;
    const next = vi.fn() as NextFunction;

    safeErrorHandler(new AppError('Invalid input', 422, 'VALIDATION_ERROR'), req, res, next);
    expect(statusMock).toHaveBeenCalledWith(422);
    expect(jsonMock).toHaveBeenCalledWith({
      error: 'Invalid input',
      code: 'VALIDATION_ERROR',
    });

    safeErrorHandler(new Error('Database connection string secret'), req, res, next);
    expect(statusMock).toHaveBeenCalledWith(500);
    expect(jsonMock).toHaveBeenCalledWith({
      error: 'Internal Server Error',
      code: 'INTERNAL_ERROR',
    });
  });
});
