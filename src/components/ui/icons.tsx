// ============================================================
// src/components/ui/icons.tsx
// Custom inline SVG icon set for Vayura Atmospheric Observatory
// ============================================================

import { memo, type ReactElement } from 'react';

interface IconProps {
  className?: string;
}

/** Vayura Observatory mark: layered breath contour waves. */
export const VayuraLogo = memo(function VayuraLogo({
  className = 'w-7 h-7',
}: IconProps): ReactElement {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect
        width="32"
        height="32"
        rx="8"
        fill="var(--obs-elevated)"
        stroke="var(--obs-border-strong)"
      />
      <path
        d="M7 12.5c3.5-3.5 7.5-3.5 11 0s7.5 3.5 7-1"
        stroke="var(--obs-breath)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M7 19c3.5-3.5 7.5-3.5 11 0s7.5 3.5 7-1"
        stroke="var(--obs-breath)"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="24" cy="9" r="2" fill="var(--obs-breath)" />
    </svg>
  );
});

/** Pulse telemetry icon. */
export const PulseIcon = memo(function PulseIcon({
  className = 'w-4 h-4',
}: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 10h3.5l2-5 3 10 2.5-6.5L15 10h3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
});

/** Rhythm clock/schedule icon. */
export const RhythmIcon = memo(function RhythmIcon({
  className = 'w-4 h-4',
}: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <circle cx="10" cy="10" r="7.2" />
      <path d="M10 6v4.2l2.8 1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
});

/** Route navigation path icon. */
export const RouteIcon = memo(function RouteIcon({
  className = 'w-4 h-4',
}: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <circle cx="4.5" cy="15.5" r="2" />
      <circle cx="15.5" cy="4.5" r="2" />
      <path d="M6.5 15.5H11a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h4.5" strokeLinecap="round" />
    </svg>
  );
});

/** Indoor air quality icon. */
export const IndoorIcon = memo(function IndoorIcon({
  className = 'w-4 h-4',
}: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 9.5L10 3.5l7 6V17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5Z" strokeLinejoin="round" />
      <path d="M7.5 13c1.2-1.2 3.8-1.2 5 0" strokeLinecap="round" />
    </svg>
  );
});

/** Commons community icon. */
export const CommonsIcon = memo(function CommonsIcon({
  className = 'w-4 h-4',
}: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <circle cx="7" cy="7" r="2.5" />
      <circle cx="13.5" cy="7.5" r="2" />
      <path
        d="M2.5 16c.5-2.5 2.4-4 4.5-4s4 1.5 4.5 4M12 12.5c1.8 0 3.3 1.2 3.8 3.5"
        strokeLinecap="round"
      />
    </svg>
  );
});

/** Sun icon for light theme toggle. */
export const SunIcon = memo(function SunIcon({ className = 'w-4 h-4' }: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <circle cx="10" cy="10" r="3.5" />
      <path
        d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M15.3 4.7L14 6M6 14l-1.3 1.3"
        strokeLinecap="round"
      />
    </svg>
  );
});

/** Moon icon for dark theme toggle. */
export const MoonIcon = memo(function MoonIcon({ className = 'w-4 h-4' }: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.2 12.4A6.8 6.8 0 0 1 7.6 3.8a7 7 0 1 0 8.6 8.6Z" strokeLinejoin="round" />
    </svg>
  );
});

/** Alert warning triangle icon. */
export const AlertIcon = memo(function AlertIcon({
  className = 'w-4 h-4',
}: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <path d="M10 3L2.5 16.5h15L10 3Z" strokeLinejoin="round" />
      <path d="M10 8v4M10 14.5h.01" strokeLinecap="round" />
    </svg>
  );
});

/** Checkmark icon. */
export const CheckIcon = memo(function CheckIcon({
  className = 'w-4 h-4',
}: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
});

/** Wind dispersion icon. */
export const WindIcon = memo(function WindIcon({ className = 'w-4 h-4' }: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 8h9.5a2 2 0 1 0-2-2M3 12h12a2 2 0 1 1-2 2M3 15.5h6.5" strokeLinecap="round" />
    </svg>
  );
});

/** Smog spike bolt icon. */
export const BoltIcon = memo(function BoltIcon({ className = 'w-4 h-4' }: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <path d="M11 2.5L4.5 11H10l-1 6.5 6.5-8.5H10l1-6.5Z" strokeLinejoin="round" />
    </svg>
  );
});

/** Info circle icon. */
export const InfoIcon = memo(function InfoIcon({ className = 'w-4 h-4' }: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 9v5M10 6.5h.01" strokeLinecap="round" />
    </svg>
  );
});

/** Chevron icon (points down by default). */
export const ChevronIcon = memo(function ChevronIcon({
  className = 'w-4 h-4',
}: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <path d="M5.5 7.5l4.5 4.5 4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
});

/** Custom illustrated SVG icon for persona cards. */
export const PersonaIcon = memo(function PersonaIcon({
  subCategory,
  className = 'w-7 h-7',
}: {
  subCategory: string;
  className?: string;
}): ReactElement {
  if (subCategory === 'cyclist') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
        className={className}
      >
        <circle cx="6" cy="17" r="3.2" />
        <circle cx="18" cy="17" r="3.2" />
        <path
          d="M6 17l4.5-7h4l3.5 7M10.5 10L9 6.5H7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (subCategory === 'elderly') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
        className={className}
      >
        <circle cx="11" cy="6" r="2.5" />
        <path d="M8 21v-7l3-3.5 3 2.5v8M16 14v7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (subCategory === 'infant' || subCategory === 'asthmatic') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M12 4v8M12 12c-2-1.5-5.5-1-6 3s2.5 5 5 4.5M12 12c2-1.5 5.5-1 6 3s-2.5 5-5 4.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="7.5" r="3" />
      <path d="M5.5 20a6.5 6.5 0 0 1 13 0" strokeLinecap="round" />
    </svg>
  );
});
