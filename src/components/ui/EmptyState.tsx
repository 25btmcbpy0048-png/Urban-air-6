// ============================================================
// src/components/ui/EmptyState.tsx
// Calm empty-state card with optional action CTA
// ============================================================

import { memo, type ReactElement, type ReactNode } from 'react';
import { InfoIcon } from './icons';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

/**
 * Empty state placeholder for ungenerated plans or empty telemetry lists.
 */
export const EmptyState = memo(function EmptyState({
  title,
  description,
  action,
}: EmptyStateProps): ReactElement {
  return (
    <div className="obs-panel p-8 text-center flex flex-col items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-[var(--obs-breath-soft)] text-[var(--obs-breath)] flex items-center justify-center">
        <InfoIcon className="w-5 h-5" />
      </div>
      <h3 className="font-display text-base font-bold text-[var(--obs-text)]">{title}</h3>
      <p className="text-xs text-[var(--obs-text-muted)] max-w-md leading-relaxed">{description}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
});
