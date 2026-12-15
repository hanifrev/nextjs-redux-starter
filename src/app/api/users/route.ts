import { NextResponse } from 'next/server';
import fetcher from '@/common/utils/fetcher';
import type { User } from '@/lib/services/types/Users';

export async function GET() {
  try {
    const users = await fetcher<User[]>({
      path: '/users',
      isExternal: true,
      options: { next: { revalidate: 3600 } },
    });
    return NextResponse.json(users);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Could not load users from the upstream API' },
      { status: 502 }
    );
  }
}
