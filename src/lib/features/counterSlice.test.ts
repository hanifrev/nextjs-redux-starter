import { describe, expect, it } from 'vitest';
import reducer, {
  decrement,
  increment,
  incrementByAmount,
} from './counterSlice';

describe('counterSlice', () => {
  it('starts at 0', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual({ value: 0 });
  });

  it('increments, decrements and adds an amount', () => {
    let state = reducer(undefined, increment());
    state = reducer(state, incrementByAmount(5));
    state = reducer(state, decrement());
    expect(state.value).toBe(5);
  });
});
