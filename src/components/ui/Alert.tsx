// ============================================================
// src/components/ui/Alert.tsx
// Global assertive emergency smog alert banner
// ============================================================

import { memo, type ReactElement } from 'react';
import type { CommunityAlert } from '@/types';
import { AlertIcon } from './icons';

interface AlertProps {
  alerts: CommunityAlert[];
  onDismiss: (id: string) => void;
}

/**
 * Assertive ARIA-live banner displaying active emergency smog alerts.
 */
export const Alert = memo(function Alert({ alerts, onDismiss }: AlertProps): ReactElement | null {
  const emergencyAlerts = alerts.filter((a) => a.severity === 'emergency');
  if (emergencyAlerts.length === 0) return null;

  return (
    <div className="max-w-7xl w-full mx-auto px-4 pt-3 flex flex-col gap-2">
      {emergencyAlerts.map((alert) => (
        <div
          key={alert.id}
          role="alert"
          aria-live="assertive"
          className="bg-[var(--aqi-unhealthy)]/12 border border-[var(--aqi-unhealthy)]/50 rounded-[var(--radius-md)] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
        >
          <div className="flex items-start gap-2.5">
            <AlertIcon className="w-4 h-4 text-[var(--aqi-unhealthy)] shrink-0 mt-0.5" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-num text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--aqi-unhealthy)] text-white">
                  {alert.zone}
                </span>
                <strong className="text-[var(--obs-text)]">{alert.headline}</strong>
              </div>
              <p className="text-[var(--obs-text-muted)] mt-1">{alert.instructions}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onDismiss(alert.id)}
            className="min-h-[36px] px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--obs-elevated)] border border-[var(--obs-border)] text-[var(--obs-text)] font-semibold hover:border-[var(--obs-border-strong)] self-end sm:self-center cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      ))}
    </div>
  );
});
