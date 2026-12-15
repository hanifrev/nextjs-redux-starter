export interface FetchRequest<Req> {
  path: string;
  data?: Req;
  query?: Record<string, string | number>;
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT';
  headers?: HeadersInit;
  options?: RequestInit;
  isExternal?: boolean;
}

export const DEFAULT_API_URL = 'https://jsonplaceholder.typicode.com';

export function buildUrl(
  base: string,
  path: string,
  query?: FetchRequest<unknown>['query']
): string {
  const url = new URL(`${base.replace(/\/$/, '')}${path}`);
  for (const [key, value] of Object.entries(query ?? {})) {
    url.searchParams.append(key, String(value));
  }
  return url.href;
}

// Server-side fetch helper. isExternal calls the upstream API directly;
// otherwise it calls this app's own /api routes.
async function fetcher<Res, Req = never>({
  path,
  data,
  query,
  method = 'GET',
  headers = {},
  options,
  isExternal = false,
}: FetchRequest<Req>): Promise<Res> {
  const base = isExternal
    ? (process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL)
    : `${process.env.NEXT_PUBLIC_URL ?? 'http://localhost:3000'}/api`;

  const response = await fetch(buildUrl(base, path, query), {
    method,
    body: data === undefined ? undefined : JSON.stringify(data),
    credentials: 'same-origin',
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  });

  if (!response.ok) {
    throw new Error(`${method} ${path} failed with status ${response.status}`);
  }

  return (await response.json()) as Res;
}

export default fetcher;
