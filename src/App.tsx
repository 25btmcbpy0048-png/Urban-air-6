// ============================================================
// src/App.tsx
// Thin AppShell Router and Observatory Layout Orchestrator
// ============================================================

import { memo, type ReactElement } from 'react';
import { AppContextProvider } from '@/context/AppContext';
import { useAppContext } from '@/context/useAppContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AccessibilityMode, TabId } from '@/types';
import { TopBar } from '@/components/Shell/TopBar';
import { SideRail } from '@/components/Shell/SideRail';
import { MobileDock } from '@/components/Shell/MobileDock';
import { Alert } from '@/components/ui/Alert';
import { VayuraLogo } from '@/components/ui/icons';
import { PulseView } from '@/components/Pulse/PulseView';
import { RhythmView } from '@/components/Rhythm/RhythmView';
import { RouteView } from '@/components/Route/RouteView';
import { IndoorView } from '@/components/Indoor/IndoorView';
import { CommonsView } from '@/components/Commons/CommonsView';

const AppShell = memo(function AppShell(): ReactElement {
  const { activeTab, alerts, dismissAlert, accessibilityMode } = useAppContext();

  return (
    <div
      className={`min-h-screen flex flex-col justify-between pb-20 lg:pb-0 ${
        accessibilityMode === AccessibilityMode.HighContrast ? 'contrast-125' : ''
      }`}
    >
      <TopBar />
      <Alert alerts={alerts} onDismiss={dismissAlert} />

      <div className="max-w-[1440px] w-full mx-auto flex-1 flex">
        <SideRail />

        <main
          id="main-content"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          tabIndex={-1}
          className="flex-1 min-w-0 px-4 md:px-6 py-6 focus:outline-none"
        >
          {activeTab === TabId.Dashboard && <PulseView />}
          {activeTab === TabId.Routine && <RhythmView />}
          {activeTab === TabId.Transit && <RouteView />}
          {activeTab === TabId.IAQ && <IndoorView />}
          {activeTab === TabId.Community && <CommonsView />}
        </main>
      </div>

      <MobileDock />

      <footer
        aria-label="Application footer"
        className="border-t border-[var(--obs-border)] bg-[var(--obs-surface)]/70 py-5 text-xs text-[var(--obs-text-muted)]"
      >
        <div className="max-w-[1440px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <VayuraLogo className="w-5 h-5" />
            <span className="font-display font-bold text-[var(--obs-text)]">Vayura</span>
            <span className="text-[var(--obs-text-subtle)]">•</span>
            <span className="font-mono-num text-[11px] px-2 py-0.5 rounded-full obs-subpanel">
              WCAG 2.2 AA
            </span>
            <span className="font-mono-num text-[11px] px-2 py-0.5 rounded-full obs-subpanel">
              EPA AQI
            </span>
          </div>
          <div className="text-[11px] text-[var(--obs-text-subtle)] font-mono-num">
            React 19 • TypeScript • Vite • Express 5 • Gemini 3.1 Flash Lite
          </div>
        </div>
      </footer>
    </div>
  );
});

/** Root Vayura application component. */
export default function App(): ReactElement {
  return (
    <ThemeProvider>
      <AppContextProvider>
        <AppShell />
      </AppContextProvider>
    </ThemeProvider>
  );
}
