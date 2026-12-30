/*
  Warnings:

  - A unique constraint covering the columns `[publicToken]` on the table `prescriptions` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "prescriptions" ADD COLUMN     "publicToken" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "prescriptions_publicToken_key" ON "prescriptions"("publicToken");

-- CreateIndex
CREATE INDEX "prescriptions_publicToken_idx" ON "prescriptions"("publicToken");
