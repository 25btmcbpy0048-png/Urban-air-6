// ============================================================
// src/context/appContextObject.ts
// React context instance separated for react/only-export-components
// ============================================================

import { createContext } from 'react';
import type { AppContextValue } from './types';

export const AppContext = createContext<AppContextValue | null>(null);
