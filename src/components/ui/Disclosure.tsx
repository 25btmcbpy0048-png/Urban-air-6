// ============================================================
// src/components/ui/Disclosure.tsx
// Tooltip-free accessible expandable disclosure panel
// ============================================================

import { memo, useState, type ReactElement, type ReactNode } from 'react';
import { ChevronIcon } from './icons';

interface DisclosureProps {
  summary: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

/**
 * Accessible expandable disclosure button + panel (replaces hover tooltips).
 */
export const Disclosure = memo(function Disclosure({
  summary,
  children,
  defaultOpen = false,
}: DisclosureProps): ReactElement {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  return (
    <div className="mt-2">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-[var(--obs-breath)] hover:underline cursor-pointer"
      >
        <span>{summary}</span>
        <ChevronIcon className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="mt-2 pt-2 border-t border-[var(--obs-border)] text-xs text-[var(--obs-text-muted)] leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
});
