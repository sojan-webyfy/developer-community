import Image from "next/image"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center justify-center gap-10 px-6 py-32 text-center bg-white dark:bg-black">
        <Image
          className=""
          src="/code.png"
          alt="Webyfy logo"
          width={100}
          height={24}
          priority
        />

        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
            Coming Soon
          </h1>

          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              Webyfy Developer Community
            </span>{" "}
            is building a platform focused on tech updates, practical insights,
            and real-world development knowledge.
          </p>

          <p className="text-base text-zinc-500 dark:text-zinc-500">
            Stay tuned for articles, tools, discussions, and updates curated for
            modern developers.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href="#"
            className="flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Tech Updates Coming Soon
          </a>

          <a
            href="#"
            className="flex h-12 items-center justify-center rounded-full border border-zinc-300 px-6 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            Join the Community
          </a>
        </div>

       
      </main>
    </div>
  )
}
