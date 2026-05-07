import Link from "next/link";
import { redirect } from "next/navigation";
import { PostForm } from "@/app/components/PostForm";
import { requireUser } from "@/lib/auth";

export default async function NewPostPage() {
  const user = await requireUser();
  if (!user) redirect("/login");

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">
      <Link href="/" className="text-sm font-semibold text-teal-700">
        Back to posts
      </Link>
      <section className="mt-8 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-black tracking-tight">New post</h1>
        <p className="mt-2 text-zinc-600">
          Write a post and publish it with a server action.
        </p>
        <div className="mt-8">
          <PostForm />
        </div>
      </section>
    </main>
  );
}
