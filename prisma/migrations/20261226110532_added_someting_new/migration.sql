-- AlterTable
ALTER TABLE "prescriptions" ADD COLUMN     "clinicalnotes" TEXT;

-- AlterTable
ALTER TABLE "rx_allopathic" ADD COLUMN     "duration" VARCHAR(120),
ADD COLUMN     "frequency" VARCHAR(120),
ADD COLUMN     "mealTiming" VARCHAR(120);

-- AlterTable
ALTER TABLE "rx_ayurvedic" ADD COLUMN     "duration" VARCHAR(120),
ADD COLUMN     "frequency" VARCHAR(120),
ADD COLUMN     "mealTiming" VARCHAR(120);

-- AlterTable
ALTER TABLE "rx_herbal" ADD COLUMN     "duration" VARCHAR(120),
ADD COLUMN     "frequency" VARCHAR(120),
ADD COLUMN     "mealTiming" VARCHAR(120);

-- AlterTable
ALTER TABLE "rx_homeo" ADD COLUMN     "duration" VARCHAR(120),
ADD COLUMN     "frequency" VARCHAR(120),
ADD COLUMN     "mealTiming" VARCHAR(120);

-- AlterTable
ALTER TABLE "rx_tests" ADD COLUMN     "duration" VARCHAR(120),
ADD COLUMN     "frequency" VARCHAR(120),
ADD COLUMN     "mealTiming" VARCHAR(120);

-- AlterTable
ALTER TABLE "rx_unani" ADD COLUMN     "duration" VARCHAR(120),
ADD COLUMN     "frequency" VARCHAR(120),
ADD COLUMN     "mealTiming" VARCHAR(120);

-- AlterTable
ALTER TABLE "rx_unmatched_medicines" ADD COLUMN     "duration" VARCHAR(120),
ADD COLUMN     "frequency" VARCHAR(120),
ADD COLUMN     "mealTiming" VARCHAR(120);
