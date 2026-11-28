// ============================================================
// src/components/Shell/SideRail.tsx
// Collapsible desktop side navigation rail (flips automatically in RTL)
// ============================================================

import { memo, useState, type ReactElement } from 'react';
import { useAppContext } from '@/context/useAppContext';
import { TRANSLATIONS } from '@/lib/constants';
import { buildNavItems } from './navItems';
import { ChevronIcon } from '@/components/ui/icons';

/**
 * Collapsible left/start side rail holding the accessible `role="tablist"` navigation.
 */
export const SideRail = memo(function SideRail(): ReactElement {
  const { activeTab, setActiveTab, language } = useAppContext();
  const [collapsed, setCollapsed] = useState<boolean>(false);

  const t = TRANSLATIONS[language] ?? TRANSLATIONS['en'] ?? {};
  const navItems = buildNavItems(t);

  return (
    <aside
      aria-label="Observatory navigation rail"
      className={`hidden lg:flex flex-col justify-between shrink-0 border-e border-[var(--obs-border)] bg-[var(--obs-surface)]/70 transition-[width] duration-200 ${
        collapsed ? 'w-[76px]' : 'w-[220px]'
      }`}
    >
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between px-2 py-1">
          {!collapsed && (
            <span className="text-[10px] font-mono-num uppercase tracking-widest text-[var(--obs-text-subtle)]">
              Modules
            </span>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? 'Expand navigation rail' : 'Collapse navigation rail'}
            aria-expanded={!collapsed}
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--obs-text-muted)] hover:text-[var(--obs-text)] hover:bg-[var(--obs-elevated)] cursor-pointer"
          >
            <ChevronIcon
              className={`w-4 h-4 transition-transform ${collapsed ? '-rotate-90' : 'rotate-90'}`}
            />
          </button>
        </div>

        <nav aria-label="Main application tabs">
          <div
            role="tablist"
            aria-label="Main navigation panels"
            aria-orientation="vertical"
            className="flex flex-col gap-1"
          >
            {navItems.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 min-h-[44px] px-3 py-2.5 rounded-[var(--radius-sm)] text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--obs-breath-soft)] text-[var(--obs-breath)] border border-[var(--obs-breath)]/35'
                      : 'text-[var(--obs-text-muted)] hover:text-[var(--obs-text)] hover:bg-[var(--obs-elevated)] border border-transparent'
                  }`}
                >
                  <span className="shrink-0">{tab.icon}</span>
                  {!collapsed && <span className="truncate">{tab.label}</span>}
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {!collapsed && (
        <div className="p-4 m-3 obs-subpanel text-[11px] text-[var(--obs-text-muted)] leading-relaxed">
          <div className="font-semibold text-[var(--obs-text)] mb-1">Observatory Mode</div>
          <p>{t.appDescriptor ?? 'Breathe smarter through smog season.'}</p>
        </div>
      )}
    </aside>
  );
});
