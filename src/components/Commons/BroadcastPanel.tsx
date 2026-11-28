// ============================================================
// src/components/Commons/BroadcastPanel.tsx
// Alert-ticker style emergency smog broadcast generator & live alerts
// ============================================================

import { memo, type ReactElement } from 'react';
import { Language, type CommunityAlert } from '@/types';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { Toast } from '@/components/ui/Toast';
import { AlertIcon } from '@/components/ui/icons';

interface BroadcastPanelProps {
  language: Language;
  aiAdvisory: string | null;
  isGenerating: boolean;
  fallbackNotice: string | null;
  alerts: CommunityAlert[];
  onGenerateAdvisory: () => void;
  onDismissAlert: (id: string) => void;
  onDismissNotice: () => void;
}

/**
 * Alert-ticker style multilingual emergency broadcast generator and alert stream.
 */
export const BroadcastPanel = memo(function BroadcastPanel({
  language,
  aiAdvisory,
  isGenerating,
  fallbackNotice,
  alerts,
  onGenerateAdvisory,
  onDismissAlert,
  onDismissNotice,
}: BroadcastPanelProps): ReactElement {
  return (
    <div className="obs-panel p-6 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-[var(--obs-text)]">
            Multilingual Emergency Smog Advisories
          </h3>
          <p className="text-xs text-[var(--obs-text-muted)] mt-0.5">
            Live broadcast ticker for neighborhood associations and school boards.
          </p>
        </div>

        <Button variant="primary" onClick={onGenerateAdvisory} disabled={isGenerating}>
          {isGenerating ? 'Synthesizing Broadcast…' : 'Generate Localized Advisory'}
        </Button>
      </div>

      {isGenerating && <Skeleton lines={2} />}

      {fallbackNotice && (
        <Toast message={fallbackNotice} tone="warning" onDismiss={onDismissNotice} />
      )}

      {!isGenerating && aiAdvisory && (
        <section
          aria-label="Generated community advisory"
          className={`obs-subpanel p-4 border-s-4 border-s-[var(--obs-breath)] text-sm text-[var(--obs-text)] leading-relaxed ${
            language === Language.Arabic ? 'font-arabic text-right' : ''
          }`}
        >
          <div className="font-mono-num text-[11px] font-bold uppercase tracking-wider text-[var(--obs-breath)] mb-1.5">
            Official Broadcast ({language.toUpperCase()})
          </div>
          <p>{aiAdvisory}</p>
        </section>
      )}

      <div className="flex flex-col gap-2.5">
        {alerts.map((alert) => {
          const isEmergency = alert.severity === 'emergency';
          return (
            <div
              key={alert.id}
              role="alert"
              aria-live="assertive"
              className={`obs-subpanel p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isEmergency
                  ? 'border-[var(--aqi-unhealthy)]/45 bg-[var(--aqi-unhealthy)]/10'
                  : 'border-[var(--aqi-moderate)]/45 bg-[var(--aqi-moderate)]/10'
              }`}
            >
              <div className="flex items-start gap-3">
                <AlertIcon
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isEmergency ? 'text-[var(--aqi-unhealthy)]' : 'text-[var(--aqi-moderate)]'
                  }`}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-num text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[var(--obs-surface)] border border-[var(--obs-border)] text-[var(--obs-text)]">
                      {alert.zone}
                    </span>
                    <h4 className="font-display font-bold text-sm text-[var(--obs-text)]">
                      {alert.headline}
                    </h4>
                  </div>
                  <p className="text-xs text-[var(--obs-text-muted)] mt-1">{alert.instructions}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onDismissAlert(alert.id)}
                className="min-h-[36px] text-xs px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--obs-surface)] border border-[var(--obs-border)] text-[var(--obs-text)] font-semibold self-end sm:self-center cursor-pointer"
              >
                Acknowledge
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
});
