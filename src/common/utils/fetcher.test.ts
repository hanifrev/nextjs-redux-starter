import { afterEach, describe, expect, it, vi } from 'vitest';
import fetcher, { buildUrl } from './fetcher';

afterEach(() => vi.unstubAllGlobals());

describe('buildUrl', () => {
  it('joins base and path and adds query params', () => {
    expect(buildUrl('https://api.test/', '/users', { page: 2, q: 'a b' })).toBe(
      'https://api.test/users?page=2&q=a+b'
    );
  });
});

describe('fetcher', () => {
  it('sends JSON and returns the parsed body', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ id: 1 }), { status: 200 })
      );
    vi.stubGlobal('fetch', fetchMock);

    const result = await fetcher<{ id: number }, { name: string }>({
      path: '/users',
      method: 'POST',
      data: { name: 'Ada' },
      isExternal: true,
    });

    expect(result).toEqual({ id: 1 });
    const [, init] = fetchMock.mock.calls[0];
    expect(init.method).toBe('POST');
    expect(init.body).toBe('{"name":"Ada"}');
    expect(init.headers['Content-Type']).toBe('application/json');
  });

  it('throws with the status when the response is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response('nope', { status: 503 }))
    );

    await expect(fetcher({ path: '/users', isExternal: true })).rejects.toThrow(
      'GET /users failed with status 503'
    );
  });
});
