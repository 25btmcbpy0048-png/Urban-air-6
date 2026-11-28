// ============================================================
// src/components/ui/Button.tsx
// Accessible button primitive with 44px minimum touch target
// ============================================================

import { memo, type ButtonHTMLAttributes, type ReactElement, type ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--obs-breath)] text-[var(--obs-on-breath)] hover:opacity-90 border border-transparent font-semibold',
  secondary:
    'bg-[var(--obs-elevated)] text-[var(--obs-text)] hover:border-[var(--obs-border-strong)] border border-[var(--obs-border)] font-medium',
  ghost:
    'bg-transparent text-[var(--obs-text-muted)] hover:text-[var(--obs-text)] hover:bg-[var(--obs-elevated)] border border-transparent font-medium',
  danger:
    'bg-[var(--aqi-unhealthy)]/15 text-[var(--aqi-unhealthy)] hover:bg-[var(--aqi-unhealthy)]/25 border border-[var(--aqi-unhealthy)]/40 font-semibold',
};

/**
 * Shared Observatory button primitive enforcing WCAG 44px minimum touch height.
 */
export const Button = memo(function Button({
  variant = 'secondary',
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps): ReactElement {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs rounded-[var(--radius-sm)] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
});
