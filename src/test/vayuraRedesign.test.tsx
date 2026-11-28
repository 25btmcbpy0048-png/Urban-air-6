// ============================================================
// src/test/vayuraRedesign.test.tsx
// Tests for Vayura rebrand: theme toggle persistence, storage-key migration,
// radial gauge .sr-only twin, MobileDock/SideRail navigation, and RTL flip
// ============================================================

import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '@/App';
import { AppContextProvider } from '@/context/AppContext';
import { PulseView } from '@/components/Pulse/PulseView';
import { migrateLegacyStorageKeys, resetStorageMigrationForTest } from '@/services/storageService';
import { THEME_STORAGE_KEY } from '@/context/themeContextObject';

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.removeAttribute('dir');
  document.documentElement.removeAttribute('lang');
});

describe('Theme toggle & persistence', () => {
  it('toggles between dark and light themes and persists vayura_theme_v1', () => {
    render(<App />);
    const toggleBtn = screen.getByRole('button', { name: /Switch to light theme/i });
    fireEvent.click(toggleBtn);

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');

    const backToDark = screen.getByRole('button', { name: /Switch to dark theme/i });
    fireEvent.click(backToDark);

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });
});

describe('Storage key migration', () => {
  it('migrates legacy storage keys into vayura_*_v1 and removes old keys', () => {
    const legacyPrefix = ['aero', 'guard_'].join('');
    const legacyKey = `${legacyPrefix}selected_zone_id_v1`;
    localStorage.setItem(legacyKey, JSON.stringify('Z-INDUSTRIAL'));

    resetStorageMigrationForTest();
    migrateLegacyStorageKeys();

    expect(localStorage.getItem('vayura_selected_zone_id_v1')).toBe(JSON.stringify('Z-INDUSTRIAL'));
    expect(localStorage.getItem(legacyKey)).toBeNull();
  });
});

describe('AqiHero radial gauge .sr-only twin', () => {
  it('renders an accessible .sr-only readout alongside the radial EPA gauge', () => {
    render(
      <AppContextProvider>
        <PulseView />
      </AppContextProvider>
    );

    const gaugeTwin = screen.getByText(/EPA AQI radial gauge reading/i);
    expect(gaugeTwin).toBeInTheDocument();
    expect(gaugeTwin).toHaveClass('sr-only');
  });
});

describe('SideRail, MobileDock & RTL flip', () => {
  it('navigates via MobileDock and flips document direction to RTL for Arabic', () => {
    render(<App />);

    const mobileNav = screen.getByRole('navigation', { name: /Mobile bottom navigation/i });
    const indoorDockBtn = mobileNav.querySelectorAll('button')[3];
    if (!indoorDockBtn) throw new Error('Expected Indoor button in MobileDock');
    fireEvent.click(indoorDockBtn);
    expect(screen.getByText(/Room CADR & Indoor Air Quality/i)).toBeInTheDocument();

    const langSelect = screen.getByLabelText(/Select Language/i);
    fireEvent.change(langSelect, { target: { value: 'ar' } });
    expect(document.documentElement.getAttribute('dir')).toBe('rtl');
    expect(document.documentElement.getAttribute('lang')).toBe('ar');
  });
});
