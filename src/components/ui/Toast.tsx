// ============================================================
// src/components/ui/Toast.tsx
// Accessible inline notification toast with dismiss button
// ============================================================

import { memo, type ReactElement } from 'react';
import { AlertIcon, CheckIcon } from './icons';

interface ToastProps {
  message: string;
  tone?: 'info' | 'warning' | 'success';
  onDismiss?: () => void;
}

/**
 * Inline status toast for transient feedback and fallback notices.
 */
export const Toast = memo(function Toast({
  message,
  tone = 'info',
  onDismiss,
}: ToastProps): ReactElement {
  const toneClasses =
    tone === 'warning'
      ? 'border-[var(--aqi-moderate)]/50 bg-[var(--aqi-moderate)]/10 text-[var(--obs-text)]'
      : tone === 'success'
        ? 'border-[var(--obs-breath)]/50 bg-[var(--obs-breath-soft)] text-[var(--obs-text)]'
        : 'border-[var(--obs-border-strong)] bg-[var(--obs-elevated)] text-[var(--obs-text)]';

  return (
    <output
      aria-live="polite"
      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-[var(--radius-md)] border text-xs ${toneClasses}`}
    >
      <div className="flex items-center gap-2">
        {tone === 'success' ? (
          <CheckIcon className="w-4 h-4 text-[var(--obs-breath)] shrink-0" />
        ) : (
          <AlertIcon className="w-4 h-4 text-[var(--aqi-moderate)] shrink-0" />
        )}
        <span>{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="text-xs font-semibold text-[var(--obs-text-muted)] hover:text-[var(--obs-text)] px-2 py-1 cursor-pointer"
        >
          Dismiss
        </button>
      )}
    </output>
  );
});
