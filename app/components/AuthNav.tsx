"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

function useLoggedIn() {
  const pathname = usePathname();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("/api/session", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: { loggedIn?: boolean }) => {
        if (active) setLoggedIn(Boolean(data.loggedIn));
      })
      .catch(() => {
        if (active) setLoggedIn(false);
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  return loggedIn;
}

export function AuthNav() {
  const loggedIn = useLoggedIn();

  if (!loggedIn) {
    return (
      <>
        <Link className="hover:text-teal-700" href="/login">
          Login
        </Link>
        <Link className="hover:text-teal-700" href="/register">
          Register
        </Link>
      </>
    );
  }

  return (
    <>
      <Link className="hover:text-teal-700" href="/posts/new">
        New
      </Link>
      <Link className="hover:text-teal-700" href="/posts/delete">
        Delete
      </Link>
      <Link className="hover:text-teal-700" href="/logout">
        Logout
      </Link>
    </>
  );
}

export function CreatePostCta() {
  const loggedIn = useLoggedIn();
  if (!loggedIn) return null;

  return (
    <Link
      href="/posts/new"
      className="inline-flex w-fit rounded-lg bg-zinc-950 px-5 py-3 font-semibold text-white transition hover:bg-teal-700"
    >
      Create post
    </Link>
  );
}
