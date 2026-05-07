"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { ActionState } from "@/app/actions";

type AuthFormProps = {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  buttonLabel: string;
  footerHref: string;
  footerLabel: string;
  footerText: string;
};

export function AuthForm({
  action,
  buttonLabel,
  footerHref,
  footerLabel,
  footerText,
}: AuthFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="space-y-5">
      <label className="block">
        <span className="text-sm font-medium text-zinc-700">Email</span>
        <input
          name="email"
          type="email"
          required
          className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-zinc-950 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-zinc-700">Password</span>
        <input
          name="password"
          type="password"
          minLength={6}
          required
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
        className="w-full rounded-lg bg-zinc-950 px-5 py-3 font-semibold text-white transition hover:bg-teal-700 disabled:cursor-wait disabled:bg-zinc-400"
      >
        {pending ? "Working..." : buttonLabel}
      </button>
      <p className="text-center text-sm text-zinc-600">
        {footerText}{" "}
        <Link href={footerHref} className="font-semibold text-teal-700">
          {footerLabel}
        </Link>
      </p>
    </form>
  );
}
