// ============================================================
// src/components/Shell/navItems.ts
// Shared navigation tab descriptors for SideRail and MobileDock
// ============================================================

import { createElement, type ReactNode } from 'react';
import { TabId } from '@/types';
import { CommonsIcon, IndoorIcon, PulseIcon, RhythmIcon, RouteIcon } from '@/components/ui/icons';

export interface NavItem {
  id: TabId;
  label: string;
  icon: ReactNode;
}

/**
 * Builds the 5 primary navigation items using localized labels.
 */
export function buildNavItems(t: Record<string, string>): NavItem[] {
  return [
    { id: TabId.Dashboard, label: t.tabDashboard ?? 'Pulse', icon: createElement(PulseIcon) },
    { id: TabId.Routine, label: t.tabRoutine ?? 'Rhythm', icon: createElement(RhythmIcon) },
    { id: TabId.Transit, label: t.tabTransit ?? 'Route', icon: createElement(RouteIcon) },
    { id: TabId.IAQ, label: t.tabIAQ ?? 'Indoor', icon: createElement(IndoorIcon) },
    { id: TabId.Community, label: t.tabCommunity ?? 'Commons', icon: createElement(CommonsIcon) },
  ];
}
