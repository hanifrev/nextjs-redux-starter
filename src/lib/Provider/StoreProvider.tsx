'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { setupListeners } from '@reduxjs/toolkit/query';
import { makeStore, type AppStore } from '../store';

export default function StoreProvider({ children }: { children: ReactNode }) {
  // The initializer runs once per mount, so each request (and each browser
  // tab) gets its own store, and re-renders keep the same one.
  const [store] = useState<AppStore>(() => makeStore());

  // Refetch on window focus and reconnect. Browser only, cleaned up on unmount.
  useEffect(() => setupListeners(store.dispatch), [store]);

  return <Provider store={store}>{children}</Provider>;
}
