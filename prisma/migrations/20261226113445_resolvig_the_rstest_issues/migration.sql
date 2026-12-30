/*
  Warnings:

  - You are about to drop the column `duration` on the `rx_tests` table. All the data in the column will be lost.
  - You are about to drop the column `frequency` on the `rx_tests` table. All the data in the column will be lost.
  - You are about to drop the column `mealTiming` on the `rx_tests` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "rx_tests" DROP COLUMN "duration",
DROP COLUMN "frequency",
DROP COLUMN "mealTiming";
