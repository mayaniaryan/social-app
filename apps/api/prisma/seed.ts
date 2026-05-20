import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);
  const demo = await prisma.user.upsert({
    where: { email: "demo@example.com" },
    update: {},
    create: {
      email: "demo@example.com",
      username: "demo_user",
      passwordHash,
      profile: {
        create: {
          bio: "Welcome to Social App!",
          avatarUrl: "https://picsum.photos/200"
        }
      }
    }
  });

  const count = await prisma.post.count({ where: { authorId: demo.id } });
  if (count === 0) {
    await prisma.post.create({
      data: {
        authorId: demo.id,
        caption: "Hello world — invite your friends!",
        mediaUrl: "https://picsum.photos/800/600",
        visibility: "PUBLIC"
      }
    });
  }

  console.log("Seed OK. Demo login: demo@example.com / password123");
  console.log("Demo user id:", demo.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
