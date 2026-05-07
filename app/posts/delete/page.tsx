import Link from "next/link";
import { redirect } from "next/navigation";
import { DeletePostButton } from "@/app/components/DeletePostButton";
import { requireUser } from "@/lib/auth";
import { getPostsByOwner } from "@/lib/posts";

export default async function DeletePostsPage() {
  const user = await requireUser();
  if (!user) redirect("/login");

  const posts = await getPostsByOwner(user.id);

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-10 sm:py-14">
      <Link href="/" className="text-sm font-semibold text-teal-700">
        Back to posts
      </Link>
      <section className="mt-8">
        <h1 className="text-3xl font-black tracking-tight">Delete posts</h1>
        <p className="mt-2 text-zinc-600">
          Choose one of your posts and confirm before it is removed.
        </p>
        <div className="mt-8 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white shadow-sm">
          {posts.length === 0 ? (
            <p className="p-6 text-zinc-600">No posts to delete.</p>
          ) : (
            posts.map((post) => (
              <div
                key={post.id}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h2 className="text-lg font-bold text-zinc-950">
                    {post.title}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-500">
                    By {post.ownerEmail ?? "Unknown author"}
                  </p>
                </div>
                <DeletePostButton id={post.id} />
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
