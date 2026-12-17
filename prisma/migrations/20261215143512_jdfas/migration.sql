/*
  Warnings:

  - The primary key for the `allopathic_medicine` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `sl` on the `allopathic_medicine` table. All the data in the column will be lost.
  - You are about to drop the column `use_for` on the `allopathic_medicine` table. All the data in the column will be lost.
  - The `id` column on the `allopathic_medicine` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "allopathic_medicine" DROP CONSTRAINT "allopathic_medicine_pkey",
DROP COLUMN "sl",
DROP COLUMN "use_for",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "allopathic_medicine_pkey" PRIMARY KEY ("id");
