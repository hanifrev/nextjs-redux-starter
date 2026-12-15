import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderWithStore } from '@/test/renderWithStore';
import UsersList from './UsersList';

const users = [1, 2, 3, 4, 5].map((id) => ({
  id,
  name: `User ${id}`,
  company: { name: `Company ${id}` },
}));

afterEach(() => vi.unstubAllGlobals());

describe('UsersList', () => {
  it('loads users through RTK Query and shows the first four', async () => {
    const fetchMock = vi.fn<(request: Request) => Promise<Response>>(
      async () =>
        new Response(JSON.stringify(users), {
          headers: { 'Content-Type': 'application/json' },
        })
    );
    vi.stubGlobal('fetch', fetchMock);

    renderWithStore(<UsersList />);

    expect(screen.getByText('Loading users…')).toBeInTheDocument();
    expect(await screen.findByText('User 1')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(new URL(fetchMock.mock.calls[0][0].url).pathname).toBe('/api/users');
  });

  it('shows an error with a retry button when the request fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('down', { status: 502 }))
    );

    renderWithStore(<UsersList />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Could not load users.'
    );
    expect(screen.getByRole('button', { name: 'Try again' })).toBeVisible();
  });
});
