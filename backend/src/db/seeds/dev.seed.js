const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const { INSTITUTION_DEPARTMENTS, INSTITUTION_BUILDINGS } = require('./referenceData');

const prisma = new PrismaClient();

async function main() {
  console.info('Starting complete dev database seeding...');

  await prisma.reportStatusHistory.deleteMany();
  await prisma.reportReporter.deleteMany();
  await prisma.report.deleteMany();
  await prisma.admin.deleteMany();
  await prisma.room.deleteMany();
  await prisma.building.deleteMany();
  await prisma.stream.deleteMany();
  await prisma.department.deleteMany();

  const passwordHash = await bcrypt.hash('admin123', 12);
  const admin = await prisma.admin.create({
    data: {
      username: 'admin',
      passwordHash,
    },
  });
  console.info(`Seeded Dev Admin: username = "admin", password = "admin123" (ID: ${admin.id})`);

  for (const deptData of INSTITUTION_DEPARTMENTS) {
    await prisma.department.create({
      data: {
        name: deptData.name,
        streams: {
          create: deptData.streams.map((s) => ({ name: s })),
        },
      },
    });
  }
  console.info(
    `Seeded ${INSTITUTION_DEPARTMENTS.length} departments with ${INSTITUTION_DEPARTMENTS.reduce(
      (acc, d) => acc + d.streams.length,
      0
    )} streams.`
  );

  for (const bldgData of INSTITUTION_BUILDINGS) {
    await prisma.building.create({
      data: {
        name: bldgData.name,
        rooms: {
          create: bldgData.rooms.map((r) => ({ name: r })),
        },
      },
    });
  }
  console.info(`Seeded ${INSTITUTION_BUILDINGS.length} campus buildings.`);
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
