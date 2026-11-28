// ============================================================
// src/components/Shell/TopBar.tsx
// Slim observatory top bar with zone, language, theme, and a11y controls
// ============================================================

import { memo, useEffect, useState, type ReactElement } from 'react';
import { useAppContext } from '@/context/useAppContext';
import { useTheme } from '@/context/useTheme';
import { AccessibilityMode, Language } from '@/types';
import { TRANSLATIONS, AQI_STYLE_BY_CATEGORY } from '@/lib/constants';
import { calculateAQICategory } from '@/lib/compute';
import { MoonIcon, SunIcon, VayuraLogo } from '@/components/ui/icons';

/**
 * Slim observatory header bar with brand mark, live age indicator, zone selector,
 * language switcher, dark/light theme toggle, and accessibility mode selector.
 */
export const TopBar = memo(function TopBar(): ReactElement {
  const {
    zones,
    selectedZone,
    setSelectedZoneId,
    language,
    setLanguage,
    accessibilityMode,
    setAccessibilityMode,
  } = useAppContext();
  const { theme, toggleTheme } = useTheme();
  const [secondsAgo, setSecondsAgo] = useState<number>(0);

  useEffect(() => {
    const updateAge = () => {
      setSecondsAgo(Math.max(0, Math.round((Date.now() - selectedZone.lastUpdated) / 1000)));
    };
    updateAge();
    const timer = window.setInterval(updateAge, 5000);
    return () => window.clearInterval(timer);
  }, [selectedZone.lastUpdated]);

  const t = TRANSLATIONS[language] ?? TRANSLATIONS['en'] ?? {};
  const aqiStyle = AQI_STYLE_BY_CATEGORY[calculateAQICategory(selectedZone.aqi)];

  return (
    <header
      aria-label="Vayura application header"
      className="sticky top-0 z-40 bg-[var(--obs-bg)]/90 backdrop-blur-md border-b border-[var(--obs-border)]"
    >
      <div className="max-w-[1440px] mx-auto px-4 h-16 flex items-center justify-between gap-3">
        {/* Brand Wordmark & Live Indicator */}
        <div className="flex items-center gap-3 min-w-0">
          <VayuraLogo className="w-8 h-8 shrink-0" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-extrabold tracking-tight text-[var(--obs-text)]">
                {t.appTitle ?? 'Vayura'}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono-num font-bold bg-[var(--obs-breath-soft)] text-[var(--obs-breath)] border border-[var(--obs-breath)]/30">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[var(--obs-breath)] animate-pulse"
                  aria-hidden="true"
                />
                LIVE
              </span>
              <span className="hidden xl:inline text-[11px] font-mono-num text-[var(--obs-text-subtle)]">
                updated {secondsAgo}s ago
              </span>
            </div>
            <p className="text-[11px] text-[var(--obs-text-muted)] hidden sm:block truncate">
              {t.appSubtitle ?? 'Urban Air Intelligence'}
            </p>
          </div>
        </div>

        {/* Controls Strip */}
        <div className="flex items-center gap-2">
          {/* Active Zone Quick Selector */}
          <div
            className={`hidden md:flex items-center gap-2 px-2.5 py-1 rounded-[var(--radius-sm)] border bg-[var(--obs-surface)] ${aqiStyle.headerBorderClass}`}
          >
            <label htmlFor="topbar-zone-select" className="sr-only">
              Active Urban Zone
            </label>
            <select
              id="topbar-zone-select"
              value={selectedZone.zoneId}
              onChange={(e) => setSelectedZoneId(e.target.value)}
              className="bg-transparent text-xs font-medium text-[var(--obs-text)] focus:outline-none cursor-pointer"
            >
              {zones.map((z) => (
                <option
                  key={z.zoneId}
                  value={z.zoneId}
                  className="bg-[var(--obs-surface)] text-[var(--obs-text)]"
                >
                  {z.zoneName}
                </option>
              ))}
            </select>
            <span className={`font-mono-num text-xs font-bold ${aqiStyle.textClass}`}>
              {selectedZone.aqi}
            </span>
          </div>

          {/* Language Switcher */}
          <div className="obs-subpanel px-1.5 py-1">
            <label htmlFor="language-select" className="sr-only">
              Select Language
            </label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent text-xs font-semibold text-[var(--obs-text)] px-1.5 py-1 focus:outline-none cursor-pointer"
            >
              <option
                value={Language.English}
                className="bg-[var(--obs-surface)] text-[var(--obs-text)]"
              >
                EN
              </option>
              <option
                value={Language.Hindi}
                className="bg-[var(--obs-surface)] text-[var(--obs-text)]"
              >
                HI
              </option>
              <option
                value={Language.Arabic}
                className="bg-[var(--obs-surface)] text-[var(--obs-text)]"
              >
                AR
              </option>
              <option
                value={Language.Spanish}
                className="bg-[var(--obs-surface)] text-[var(--obs-text)]"
              >
                ES
              </option>
            </select>
          </div>

          {/* Accessibility Mode Selector */}
          <div className="hidden sm:block obs-subpanel px-1.5 py-1">
            <label htmlFor="a11y-select" className="sr-only">
              Accessibility Mode
            </label>
            <select
              id="a11y-select"
              value={accessibilityMode}
              onChange={(e) => setAccessibilityMode(e.target.value as AccessibilityMode)}
              className="bg-transparent text-xs font-medium text-[var(--obs-text-muted)] px-1.5 py-1 focus:outline-none cursor-pointer"
            >
              <option
                value={AccessibilityMode.Standard}
                className="bg-[var(--obs-surface)] text-[var(--obs-text)]"
              >
                Standard
              </option>
              <option
                value={AccessibilityMode.HighContrast}
                className="bg-[var(--obs-surface)] text-[var(--obs-text)]"
              >
                High Contrast
              </option>
              <option
                value={AccessibilityMode.ReducedMotion}
                className="bg-[var(--obs-surface)] text-[var(--obs-text)]"
              >
                Reduced Motion
              </option>
              <option
                value={AccessibilityMode.ScreenReader}
                className="bg-[var(--obs-surface)] text-[var(--obs-text)]"
              >
                Screen Reader
              </option>
            </select>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={theme === 'light'}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[var(--radius-sm)] obs-subpanel text-[var(--obs-text)] hover:border-[var(--obs-border-strong)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
});
