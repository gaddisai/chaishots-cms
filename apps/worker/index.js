const { PrismaClient } = require('@prisma/client');
const cron = require('node-cron');

const prisma = new PrismaClient();

console.log('[Worker] Scheduler started');

cron.schedule('* * * * *', async () => {
  console.log('[Worker] Checking scheduled lessons...');

  const now = new Date();

  const lessons = await prisma.lesson.findMany({
    where: {
      status: 'SCHEDULED',
      publishAt: {
        lte: now,
      },
    },
  });

  for (const lesson of lessons) {
    await prisma.lesson.update({
      where: { id: lesson.id },
      data: {
        status: 'PUBLISHED',
        publishedAt: now,
      },
    });

    console.log(`[Worker] Published lesson ${lesson.id}`);
  }
});
