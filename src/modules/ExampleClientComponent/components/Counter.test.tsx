import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithStore } from '@/test/renderWithStore';
import ExampleCounter from './Counter';

describe('ExampleCounter', () => {
  it('updates the store and the screen when buttons are clicked', async () => {
    const user = userEvent.setup();
    const { store } = renderWithStore(<ExampleCounter />);

    await user.click(screen.getByRole('button', { name: 'Increment' }));
    await user.click(screen.getByRole('button', { name: 'Increment by 5' }));
    await user.click(screen.getByRole('button', { name: 'Decrement' }));

    expect(screen.getByRole('heading')).toHaveTextContent('Counter: 5');
    expect(store.getState().counter.value).toBe(5);
  });

  it('renders preloaded state', () => {
    renderWithStore(<ExampleCounter />, { counter: { value: 42 } });
    expect(screen.getByRole('heading')).toHaveTextContent('Counter: 42');
  });
});
