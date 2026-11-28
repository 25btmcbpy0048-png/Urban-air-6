// ============================================================
// src/components/Shell/MobileDock.tsx
// Floating bottom navigation dock for mobile & tablet viewports
// ============================================================

import { memo, type ReactElement } from 'react';
import { useAppContext } from '@/context/useAppContext';
import { TRANSLATIONS } from '@/lib/constants';
import { buildNavItems } from './navItems';

/**
 * Floating bottom navigation dock rendered on viewports narrower than 1024px.
 */
export const MobileDock = memo(function MobileDock(): ReactElement {
  const { activeTab, setActiveTab, language } = useAppContext();
  const t = TRANSLATIONS[language] ?? TRANSLATIONS['en'] ?? {};
  const navItems = buildNavItems(t);

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-3 inset-x-3 z-40 obs-panel px-2 py-1.5"
    >
      <div className="grid grid-cols-5 gap-1">
        {navItems.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 min-h-[44px] py-1 px-1 rounded-[var(--radius-sm)] text-[10px] font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[var(--obs-breath-soft)] text-[var(--obs-breath)]'
                  : 'text-[var(--obs-text-muted)] hover:text-[var(--obs-text)]'
              }`}
            >
              {tab.icon}
              <span className="truncate max-w-full">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
});
