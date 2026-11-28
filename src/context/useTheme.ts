// ============================================================
// src/context/useTheme.ts
// Hook to consume Vayura dark/light theme context
// ============================================================

import { useContext } from 'react';
import { ThemeContext, type ThemeContextValue } from './themeContextObject';

/**
 * Returns active theme mode and theme toggle handler.
 */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
