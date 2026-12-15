import { describe, expect, it } from 'vitest';
import { increment } from './features/counterSlice';
import { makeStore } from './store';

describe('makeStore', () => {
  it('returns a new store each call, so requests never share state', () => {
    const visitorA = makeStore();
    const visitorB = makeStore();

    visitorA.dispatch(increment());
    visitorA.dispatch(increment());

    expect(visitorA).not.toBe(visitorB);
    expect(visitorA.getState().counter.value).toBe(2);
    expect(visitorB.getState().counter.value).toBe(0);
  });

  it('accepts preloaded state', () => {
    const store = makeStore({ counter: { value: 7 } });
    expect(store.getState().counter.value).toBe(7);
  });
});
