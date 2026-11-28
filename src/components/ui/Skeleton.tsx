// ============================================================
// src/components/ui/Skeleton.tsx
// Shimmer loading placeholder for async AI operations
// ============================================================

import { memo, type ReactElement } from 'react';

interface SkeletonProps {
  lines?: number;
  className?: string;
}

/**
 * Accessible loading skeleton with shimmer animation (disabled in reduced-motion).
 */
export const Skeleton = memo(function Skeleton({
  lines = 3,
  className = '',
}: SkeletonProps): ReactElement {
  return (
    <output aria-label="Loading content" className={`flex flex-col gap-3 ${className}`}>
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className={`h-4 rounded-[var(--radius-sm)] obs-skeleton ${
            idx === lines - 1 ? 'w-2/3' : 'w-full'
          }`}
        />
      ))}
      <span className="sr-only">Loading…</span>
    </output>
  );
});
