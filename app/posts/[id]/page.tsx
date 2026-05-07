import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostById } from "@/lib/posts";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await getAllPosts();

  return posts.map((post) => ({
    id: String(post.id),
  }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const postId = Number(id);
  if (!Number.isInteger(postId)) notFound();

  const post = await getPostById(postId);
  if (!post) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">
      <Link href="/" className="text-sm font-semibold text-teal-700">
        Back to posts
      </Link>
      <article className="mt-8">
        <p className="text-sm font-medium text-zinc-500">
          By {post.ownerEmail ?? "Unknown author"}
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-zinc-950 sm:text-6xl">
          {post.title}
        </h1>
        <div className="mt-6 flex flex-wrap gap-2">
          {(post.tags ?? []).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-10 whitespace-pre-wrap text-lg leading-9 text-zinc-700">
          {post.content}
        </p>
      </article>
    </main>
  );
}
