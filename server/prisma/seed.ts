// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const email = 'test@example.com';
  const plain = 'strongpassword123';
  const password = await bcrypt.hash(plain, 10);

  // Upsert prevents duplicate errors if you rerun the seed
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, password },
  });

  console.log('Seeded user:', email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
