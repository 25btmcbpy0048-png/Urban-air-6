// ============================================================
// server/logger.ts
// Structured server logger with ISO timestamps and safe context serialization
// ============================================================

export type LogLevel = 'info' | 'warn' | 'error';

export interface LogEntry {
  level: LogLevel;
  timestamp: string;
  message: string;
  context?: Record<string, string | number | boolean>;
}

function formatErrorReason(err: unknown): string {
  if (err instanceof Error) {
    return err.message;
  }
  if (typeof err === 'string') {
    return err;
  }
  return 'Unknown error';
}

function emit(
  level: LogLevel,
  message: string,
  context?: Record<string, string | number | boolean>
): LogEntry {
  const entry: LogEntry = {
    level,
    timestamp: new Date().toISOString(),
    message,
    ...(context ? { context } : {}),
  };

  const serialized = JSON.stringify(entry);
  if (level === 'error') {
    console.error(serialized);
  } else if (level === 'warn') {
    console.warn(serialized);
  } else {
    console.info(serialized);
  }

  return entry;
}

/**
 * Structured server logger. Outputs single-line JSON entries without stack traces or secrets.
 */
export const logger = {
  /** Logs an informational operational event. */
  info(message: string, context?: Record<string, string | number | boolean>): LogEntry {
    return emit('info', message, context);
  },

  /** Logs a non-fatal warning or fallback condition. */
  warn(message: string, context?: Record<string, string | number | boolean>): LogEntry {
    return emit('warn', message, context);
  },

  /** Logs an error condition with a sanitized error message. */
  error(
    message: string,
    err?: unknown,
    context?: Record<string, string | number | boolean>
  ): LogEntry {
    const mergedContext =
      err !== undefined ? { ...context, reason: formatErrorReason(err) } : context;
    return emit('error', message, mergedContext);
  },
};
