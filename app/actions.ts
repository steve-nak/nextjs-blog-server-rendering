"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { posts, users } from "@/db/schema";
import {
  clearSession,
  comparePassword,
  hashPassword,
  requireUser,
  setSession,
} from "@/lib/auth";

export type ActionState = {
  error?: string;
};

function value(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}

function revalidatePosts() {
  revalidatePath("/");
  revalidatePath("/posts/[id]", "page");
  revalidatePath("/posts/delete");
}

export async function login(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const email = value(formData, "email").toLowerCase();
  const password = value(formData, "password");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  const [user] = await db.select().from(users).where(eq(users.email, email));
  if (!user || !(await comparePassword(password, user.passwordHash))) {
    return { error: "Invalid email or password." };
  }

  await setSession(user);
  redirect("/posts/new");
}

export async function register(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const email = value(formData, "email").toLowerCase();
  const password = value(formData, "password");

  if (!email || password.length < 6) {
    return { error: "Use an email and a password of at least 6 characters." };
  }

  const [existing] = await db.select().from(users).where(eq(users.email, email));
  if (existing) {
    return { error: "An account with that email already exists." };
  }

  const [user] = await db
    .insert(users)
    .values({ email, passwordHash: await hashPassword(password) })
    .returning();

  await setSession(user);
  redirect("/posts/new");
}

export async function logout() {
  await clearSession();
  redirect("/");
}

export async function createPost(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  if (!user) {
    return { error: "You need to log in before creating a post." };
  }

  const title = value(formData, "title");
  const content = value(formData, "content");
  const tags = value(formData, "tags")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  if (!title || !content) {
    return { error: "Title and content are required." };
  }

  const [post] = await db
    .insert(posts)
    .values({ title, content, tags, ownerId: user.id })
    .returning({ id: posts.id });

  revalidatePosts();
  redirect(`/posts/${post.id}`);
}

export async function deletePost(id: number) {
  const user = await requireUser();
  if (!user) {
    redirect("/login");
  }

  await db.delete(posts).where(and(eq(posts.id, id), eq(posts.ownerId, user.id)));

  revalidatePosts();
  redirect("/");
}
