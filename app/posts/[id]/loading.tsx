export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10">
      <div className="h-6 w-28 animate-pulse rounded bg-zinc-100" />
      <div className="mt-8 h-16 animate-pulse rounded-lg bg-zinc-100" />
      <div className="mt-6 h-8 w-64 animate-pulse rounded bg-zinc-100" />
      <div className="mt-10 space-y-3">
        <div className="h-5 animate-pulse rounded bg-zinc-100" />
        <div className="h-5 animate-pulse rounded bg-zinc-100" />
        <div className="h-5 w-2/3 animate-pulse rounded bg-zinc-100" />
      </div>
    </main>
  );
}
