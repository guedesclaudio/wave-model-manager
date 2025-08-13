import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      username: 'admin',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: Role.ADMIN,
    },
  });

  console.log('👤 Created admin user:', admin.email);

  // Create regular user
  const userPassword = await bcrypt.hash('user123', 12);
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      username: 'user',
      password: userPassword,
      firstName: 'Regular',
      lastName: 'User',
      role: Role.USER,
    },
  });

  console.log('👤 Created regular user:', user.email);

  // Create sample posts
  const posts = [
    {
      title: 'Welcome to our API',
      content: 'This is the first post in our NestJS API with Prisma and Redis cache.',
      published: true,
      authorId: admin.id,
    },
    {
      title: 'Getting Started Guide',
      content: 'Learn how to use our API endpoints for authentication and data management.',
      published: true,
      authorId: admin.id,
    },
    {
      title: 'Draft Post',
      content: 'This is a draft post that is not yet published.',
      published: false,
      authorId: user.id,
    },
  ];

  for (const postData of posts) {
    const post = await prisma.post.create({
      data: postData,
    });
    console.log('📝 Created post:', post.title);
  }

  console.log('✅ Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

