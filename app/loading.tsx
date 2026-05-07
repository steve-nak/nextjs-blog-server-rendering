import { PostListSkeleton } from "@/app/components/Skeletons";

export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10">
      <div className="mb-10 h-28 animate-pulse rounded-lg bg-zinc-100" />
      <PostListSkeleton />
    </main>
  );
}
