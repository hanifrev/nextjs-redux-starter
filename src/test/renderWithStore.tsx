import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { Provider } from 'react-redux';
import { makeStore, type RootState } from '@/lib/store';

// Each test gets a fresh store, the same way each request does in the app.
export function renderWithStore(
  ui: ReactElement,
  preloadedState?: Partial<RootState>
) {
  const store = makeStore(preloadedState);
  return { store, ...render(<Provider store={store}>{ui}</Provider>) };
}
