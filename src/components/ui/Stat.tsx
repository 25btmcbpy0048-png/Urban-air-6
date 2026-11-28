// ============================================================
// src/components/ui/Stat.tsx
// Tabular-numeral KPI readout primitive
// ============================================================

import { memo, type ReactElement, type ReactNode } from 'react';

interface StatProps {
  label: string;
  value: ReactNode;
  unit?: string;
  note?: string;
  accentClass?: string;
  className?: string;
}

/**
 * Tabular-numeral metric readout card for AQI, CADR, CO2, and dose statistics.
 */
export const Stat = memo(function Stat({
  label,
  value,
  unit,
  note,
  accentClass = 'text-[var(--obs-text)]',
  className = '',
}: StatProps): ReactElement {
  return (
    <div className={`obs-subpanel p-4 flex flex-col justify-between gap-1.5 ${className}`}>
      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--obs-text-subtle)]">
        {label}
      </span>
      <div className={`font-mono-num text-2xl font-bold ${accentClass}`}>
        {value}
        {unit && (
          <span className="text-xs font-normal text-[var(--obs-text-muted)] ml-1">{unit}</span>
        )}
      </div>
      {note && <p className="text-xs text-[var(--obs-text-muted)] leading-snug">{note}</p>}
    </div>
  );
});
