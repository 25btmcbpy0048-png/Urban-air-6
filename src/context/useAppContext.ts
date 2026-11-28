// ============================================================
// src/context/useAppContext.ts
// Hook to consume AeroGuard AI global application context
// ============================================================

import { useContext } from 'react';
import { AppContext } from './appContextObject';
import type { AppContextValue } from './types';

/**
 * Returns the active AeroGuard AI application context value.
 * Throws if called outside of an `AppContextProvider`.
 */
export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
}
