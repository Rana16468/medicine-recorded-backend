/*
  Warnings:

  - Added the required column `pAge` to the `prescriptions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pName` to the `prescriptions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `prescriptions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "prescriptions" ADD COLUMN     "pAge" INTEGER NOT NULL,
ADD COLUMN     "pName" VARCHAR(120) NOT NULL,
ADD COLUMN     "phone" VARCHAR(15) NOT NULL;

-- CreateIndex
CREATE INDEX "prescriptions_pName_idx" ON "prescriptions"("pName");
