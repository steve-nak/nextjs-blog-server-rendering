import Link from "next/link";
import { Suspense } from "react";
import { CreatePostCta } from "@/app/components/AuthNav";
import { PostListSkeleton } from "@/app/components/Skeletons";
import { getAllPosts } from "@/lib/posts";

export const revalidate = 60;

function excerpt(content: string) {
  return content.length > 150 ? `${content.slice(0, 150)}...` : content;
}

async function PostList() {
  const posts = await getAllPosts();

  if (posts.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center text-zinc-600">
        No posts yet.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {posts.map((post) => (
        <Link
          key={post.id}
          href={`/posts/${post.id}`}
          className="group flex min-h-56 flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
        >
          <div>
            <p className="text-sm font-medium text-teal-700">
              {post.ownerEmail ?? "Unknown author"}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 group-hover:text-teal-800">
              {post.title}
            </h2>
            <p className="mt-3 leading-7 text-zinc-600">
              {excerpt(post.content)}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {(post.tags ?? []).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <section className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase text-teal-700">
            Fresh writing
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-zinc-950 sm:text-6xl">
            Posts from the App Router.
          </h1>
        </div>
        <CreatePostCta />
      </section>
      <Suspense fallback={<PostListSkeleton />}>
        <PostList />
      </Suspense>
    </main>
  );
}
