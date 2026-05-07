import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { posts, users } from "@/db/schema";

export async function getAllPosts() {
  return db
    .select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      tags: posts.tags,
      date: posts.date,
      createdAt: posts.createdAt,
      ownerEmail: users.email,
    })
    .from(posts)
    .leftJoin(users, eq(posts.ownerId, users.id))
    .orderBy(desc(posts.createdAt));
}

export async function getPostById(id: number) {
  const [post] = await db
    .select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      tags: posts.tags,
      date: posts.date,
      createdAt: posts.createdAt,
      ownerId: posts.ownerId,
      ownerEmail: users.email,
    })
    .from(posts)
    .leftJoin(users, eq(posts.ownerId, users.id))
    .where(eq(posts.id, id));

  return post ?? null;
}

export async function getPostsByOwner(ownerId: number) {
  return db
    .select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      tags: posts.tags,
      date: posts.date,
      createdAt: posts.createdAt,
      ownerEmail: users.email,
    })
    .from(posts)
    .leftJoin(users, eq(posts.ownerId, users.id))
    .where(eq(posts.ownerId, ownerId))
    .orderBy(desc(posts.createdAt));
}
