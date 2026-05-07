"use client";

import { useTransition } from "react";
import { deletePost } from "@/app/actions";

export function DeletePostButton({ id }: { id: number }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (window.confirm("Delete this post? This cannot be undone.")) {
          startTransition(() => {
            void deletePost(id);
          });
        }
      }}
      className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 transition hover:border-red-300 hover:bg-red-50 disabled:cursor-wait disabled:text-red-300"
    >
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
}
