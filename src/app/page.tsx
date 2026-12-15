import fetcher from '@/common/utils/fetcher';
import type { User } from '@/lib/services/types/Users';
import ExampleClientComponent from '@/modules/ExampleClientComponent/page';

// Server component: fetched at build time and revalidated hourly.
// The client side of the same data goes through RTK Query (see UsersList).
async function getUserCount(): Promise<number | null> {
  try {
    const users = await fetcher<User[]>({
      path: '/users',
      isExternal: true,
      options: { next: { revalidate: 3600 } },
    });
    return users.length;
  } catch {
    return null;
  }
}

export default async function Home() {
  const userCount = await getUserCount();
  return <ExampleClientComponent serverUserCount={userCount} />;
}
