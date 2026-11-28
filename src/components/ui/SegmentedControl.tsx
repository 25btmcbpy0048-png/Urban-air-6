// ============================================================
// src/components/ui/SegmentedControl.tsx
// Accessible segmented button group for binary/multi-option toggles
// ============================================================

import { memo, type ReactElement, type ReactNode } from 'react';

export interface SegmentOption<T extends string> {
  id: T;
  label: string;
  icon?: ReactNode;
  onSelect: () => void;
}

interface SegmentedControlProps<T extends string> {
  label: string;
  options: ReadonlyArray<SegmentOption<T>>;
  activeId?: T;
  className?: string;
}

function SegmentedControlInner<T extends string>({
  label,
  options,
  activeId,
  className = '',
}: SegmentedControlProps<T>): ReactElement {
  return (
    <fieldset className={`inline-flex flex-wrap items-center gap-1 p-1 obs-subpanel ${className}`}>
      <legend className="sr-only">{label}</legend>
      {options.map((opt) => {
        const isActive = activeId === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={activeId !== undefined ? isActive : undefined}
            onClick={opt.onSelect}
            className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-[var(--radius-sm)] transition-colors cursor-pointer ${
              isActive
                ? 'bg-[var(--obs-breath)] text-[var(--obs-on-breath)]'
                : 'text-[var(--obs-text-muted)] hover:text-[var(--obs-text)] hover:bg-[var(--obs-surface)]'
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </fieldset>
  );
}

/**
 * Accessible segmented control for simulation actions and mode switches.
 */
export const SegmentedControl = memo(SegmentedControlInner) as typeof SegmentedControlInner;
