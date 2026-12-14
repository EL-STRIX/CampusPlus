-- DropForeignKey
ALTER TABLE "reports" DROP CONSTRAINT "reports_building_id_fkey";

-- DropForeignKey
ALTER TABLE "reports" DROP CONSTRAINT "reports_room_id_fkey";

-- DropIndex
DROP INDEX "reports_room_id_device_number_idx";

-- AlterTable
ALTER TABLE "report_reporters" ADD COLUMN "lab_type" TEXT;

-- AlterTable
ALTER TABLE "reports" ADD COLUMN "building_name" TEXT DEFAULT 'Main Campus',
ADD COLUMN "lab_type" TEXT,
ADD COLUMN "room_name" TEXT DEFAULT 'General Room',
ALTER COLUMN "building_id" DROP NOT NULL,
ALTER COLUMN "room_id" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "reports_room_name_device_number_idx" ON "reports"("room_name", "device_number");

-- AddForeignKey
ALTER TABLE "reports" ADD CONSTRAINT "reports_building_id_fkey" FOREIGN KEY ("building_id") REFERENCES "buildings"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reports" ADD CONSTRAINT "reports_room_id_fkey" FOREIGN KEY ("room_id") REFERENCES "rooms"("id") ON DELETE SET NULL ON UPDATE CASCADE;
