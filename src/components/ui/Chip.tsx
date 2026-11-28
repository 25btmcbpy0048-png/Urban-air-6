// ============================================================
// src/components/ui/Chip.tsx
// Compact status / metadata chip primitive
// ============================================================

import { memo, type ReactElement, type ReactNode } from 'react';

export type ChipTone = 'neutral' | 'breath' | 'warning' | 'danger';

interface ChipProps {
  tone?: ChipTone;
  className?: string;
  children: ReactNode;
}

const TONE_CLASSES: Record<ChipTone, string> = {
  neutral:
    'bg-[var(--obs-elevated)] text-[var(--obs-text-muted)] border border-[var(--obs-border)]',
  breath:
    'bg-[var(--obs-breath-soft)] text-[var(--obs-breath)] border border-[var(--obs-breath)]/35',
  warning:
    'bg-[var(--aqi-moderate)]/15 text-[var(--aqi-moderate)] border border-[var(--aqi-moderate)]/40',
  danger:
    'bg-[var(--aqi-unhealthy)]/15 text-[var(--aqi-unhealthy)] border border-[var(--aqi-unhealthy)]/40',
};

/**
 * Compact status chip for labels, risk indicators, and telemetry tags.
 */
export const Chip = memo(function Chip({
  tone = 'neutral',
  className = '',
  children,
}: ChipProps): ReactElement {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
});
