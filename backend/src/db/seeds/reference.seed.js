const { PrismaClient } = require('@prisma/client');
const { INSTITUTION_DEPARTMENTS, INSTITUTION_BUILDINGS } = require('./referenceData');

const prisma = new PrismaClient();

async function main() {
  console.info('Seeding institutional departments and campus infrastructure...');

  for (const deptData of INSTITUTION_DEPARTMENTS) {
    let dept = await prisma.department.findFirst({
      where: { name: deptData.name },
    });

    if (!dept) {
      dept = await prisma.department.create({
        data: { name: deptData.name },
      });
      console.info(`Created department: ${dept.name}`);
    }

    for (const streamName of deptData.streams) {
      const existingStream = await prisma.stream.findFirst({
        where: { name: streamName, departmentId: dept.id },
      });

      if (!existingStream) {
        await prisma.stream.create({
          data: {
            name: streamName,
            departmentId: dept.id,
          },
        });
      }
    }
  }

  for (const bldgData of INSTITUTION_BUILDINGS) {
    let bldg = await prisma.building.findFirst({
      where: { name: bldgData.name },
    });

    if (!bldg) {
      bldg = await prisma.building.create({
        data: { name: bldgData.name },
      });
      console.info(`Created building: ${bldg.name}`);
    }

    for (const roomName of bldgData.rooms) {
      const existingRoom = await prisma.room.findFirst({
        where: { name: roomName, buildingId: bldg.id },
      });

      if (!existingRoom) {
        await prisma.room.create({
          data: {
            name: roomName,
            buildingId: bldg.id,
          },
        });
      }
    }
  }

  console.info('Complete institutional reference data seeded successfully.');
}

main()
  .catch((e) => {
    console.error('Reference seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
