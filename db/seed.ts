import 'dotenv/config';
import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { users, posts } from './schema';
import bcrypt from 'bcrypt';

const sql = neon(process.env.DATABASE_URL || '');
const db = drizzle(sql, { schema: { users, posts } });

const SALT_ROUNDS = 10;

async function seed() {
  console.log('🌱 Starting database seed...');

  try {
    // Hash passwords
    const hashedPassword = await bcrypt.hash('pass123', SALT_ROUNDS);

    // Insert users
    const insertedUsers = await db
      .insert(users)
      .values([
        {
          email: 'steve@gmail.com',
          passwordHash: hashedPassword,
        },
        {
          email: 'maria@gmail.com',
          passwordHash: hashedPassword,
        },
      ])
      .returning();

    console.log('✅ Users created:', insertedUsers.map(u => u.email));

    // Create blog posts for each user
    const blogPostsData = [
      {
        title: 'Getting Started with Next.js',
        content: 'Next.js is a powerful React framework that makes building web applications easier and faster.',
        tags: ['nextjs', 'react', 'web-development'],
      },
      {
        title: 'Understanding React Hooks',
        content: 'React Hooks allow you to use state and other React features without writing a class component.',
        tags: ['react', 'hooks', 'javascript'],
      },
      {
        title: 'TypeScript Best Practices',
        content: 'TypeScript adds static typing to JavaScript, helping catch bugs before runtime.',
        tags: ['typescript', 'javascript', 'best-practices'],
      },
      {
        title: 'Database Design Principles',
        content: 'Good database design is crucial for application performance and maintainability.',
        tags: ['database', 'design', 'sql'],
      },
      {
        title: 'Introduction to Drizzle ORM',
        content: 'Drizzle is a lightweight and performant ORM for TypeScript that makes database queries type-safe.',
        tags: ['drizzle', 'orm', 'database'],
      },
      {
        title: 'Web Performance Optimization',
        content: 'Optimizing your website for performance improves user experience and SEO.',
        tags: ['performance', 'web', 'optimization'],
      },
    ];

    for (const user of insertedUsers) {
      const userPosts = blogPostsData.map(post => ({
        title: post.title,
        content: post.content,
        tags: post.tags,
        ownerId: user.id,
      }));

      const createdPosts = await db.insert(posts).values(userPosts).returning();
      console.log(`✅ Created ${createdPosts.length} posts for ${user.email}`);
    }

    console.log('🎉 Database seed completed successfully!');
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();
