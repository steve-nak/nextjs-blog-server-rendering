export function PostListSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="h-52 animate-pulse rounded-lg border border-zinc-200 bg-zinc-100"
        />
      ))}
    </div>
  );
}
