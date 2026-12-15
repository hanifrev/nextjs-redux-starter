'use client';

import Image from 'next/image';
import ExampleCounter from './components/Counter';
import UsersList from './components/UsersList';

interface Props {
  serverUserCount: number | null;
}

const ExampleClientComponent = ({ serverUserCount }: Props) => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between px-6 py-24 md:p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-linear-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Welcome to&nbsp;
          <code className="font-mono font-bold">Next.js + Redux</code>&nbsp;
          starter kit
        </p>
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-linear-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
          <a
            className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
            href="https://hanifrev.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            By{'   '}
            <Image
              src="https://ik.imagekit.io/icvij1rszoy/travel_agency/0012273862_10__1___2__CeLDnMUfg.png?updatedAt=1634633049940"
              alt="hanifrev"
              width={70}
              height={24}
              priority
            />
          </a>
        </div>
      </div>

      <div className="relative flex flex-col md:flex-row gap-6 place-items-center before:absolute before:h-[300px] before:w-full sm:before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-full sm:after:w-[240px] after:translate-x-1/3 after:bg-conic-180 after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] dark:before:bg-linear-to-br dark:before:from-transparent dark:before:to-blue-700 dark:before:opacity-10 dark:after:from-sky-900 dark:after:via-[#0141ff] dark:after:opacity-40 lg:before:h-[360px] z-[-1]">
        <Image
          className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] dark:invert"
          src="/next.svg"
          alt="Next.js Logo"
          width={180}
          height={37}
          priority
        />
        <Image
          className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] "
          src="/react.svg"
          alt="React logo"
          width={60}
          height={37}
          priority
        />
        <Image
          className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] "
          src="/typescript.svg"
          alt="TypeScript logo"
          width={60}
          height={37}
          priority
        />
        <Image
          className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] "
          src="https://repository-images.githubusercontent.com/347723622/92065800-865a-11eb-9626-dff3cb7fef55"
          alt="Redux Toolkit logo"
          width={60}
          height={37}
          priority
        />
        <Image
          className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] "
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tailwind_CSS_Logo.svg/1280px-Tailwind_CSS_Logo.svg.png"
          alt="Tailwind CSS logo"
          width={60}
          height={37}
          priority
        />
      </div>

      <ExampleCounter />

      <section className="mt-10 flex w-full flex-col items-center">
        <h2 className="text-lg font-semibold">Users</h2>
        <p className="text-sm opacity-70">
          {serverUserCount === null
            ? 'Server fetch failed; the list below still loads on the client.'
            : `${serverUserCount} users fetched on the server. First four loaded on the client with RTK Query:`}
        </p>
        <UsersList />
      </section>
    </main>
  );
};

export default ExampleClientComponent;
