// ============================================================
// src/components/ui/Card.tsx
// Observatory surface container primitive
// ============================================================

import { memo, type ReactElement, type ReactNode } from 'react';

interface CardProps {
  className?: string;
  children: ReactNode;
  sub?: boolean;
}

/**
 * Observatory surface card with hairline border and layered elevation shadow.
 */
export const Card = memo(function Card({
  className = '',
  children,
  sub = false,
}: CardProps): ReactElement {
  return <div className={`${sub ? 'obs-subpanel' : 'obs-panel'} p-5 ${className}`}>{children}</div>;
});
