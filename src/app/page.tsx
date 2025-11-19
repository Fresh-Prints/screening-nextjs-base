export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center justify-center gap-4 rounded-3xl bg-white px-12 py-16 text-center text-black shadow-lg dark:bg-zinc-900 dark:text-zinc-50">
        <p className="text-sm uppercase tracking-[0.5em] text-zinc-500 dark:text-zinc-400">
          Fresh Prints Workshop
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          Welcome to Fresh Prints Workshop
        </h1>
        <p className="max-w-lg text-lg text-zinc-600 dark:text-zinc-300">
          Glad you&apos;re here—let&apos;s build something great together.
        </p>
      </main>
    </div>
  );
}