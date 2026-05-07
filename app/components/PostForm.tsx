"use client";

import { useActionState } from "react";
import { createPost } from "@/app/actions";

export function PostForm() {
  const [state, formAction, pending] = useActionState(createPost, {});

  return (
    <form action={formAction} className="space-y-5">
      <label className="block">
        <span className="text-sm font-medium text-zinc-700">Title</span>
        <input
          name="title"
          required
          className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-zinc-950 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-zinc-700">Tags</span>
        <input
          name="tags"
          placeholder="nextjs, drizzle, auth"
          className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-zinc-950 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-zinc-700">Content</span>
        <textarea
          name="content"
          required
          rows={10}
          className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-zinc-950 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
        />
      </label>
      {state.error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-zinc-950 px-5 py-3 font-semibold text-white transition hover:bg-teal-700 disabled:cursor-wait disabled:bg-zinc-400"
      >
        {pending ? "Publishing..." : "Publish post"}
      </button>
    </form>
  );
}
