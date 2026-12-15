'use client';

import { useGetUsersQuery } from '@/lib/services/api';

export default function UsersList() {
  const { data, isLoading, isError, refetch } = useGetUsersQuery();

  if (isLoading) return <p className="mt-6 text-sm">Loading users…</p>;
  if (isError || !data) {
    return (
      <p className="mt-6 text-sm" role="alert">
        Could not load users.{' '}
        <button className="underline" onClick={() => refetch()}>
          Try again
        </button>
      </p>
    );
  }

  return (
    <ul className="mt-6 grid w-full max-w-3xl grid-cols-1 gap-2 text-sm sm:grid-cols-2">
      {data.slice(0, 4).map((user) => (
        <li key={user.id} className="rounded-lg border border-gray-300 p-3">
          <strong>{user.name}</strong>
          <span className="block opacity-70">{user.company.name}</span>
        </li>
      ))}
    </ul>
  );
}
