/*
  Warnings:

  - You are about to alter the column `name` on the `users` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(120)`.
  - You are about to alter the column `email` on the `users` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(160)`.
  - You are about to alter the column `password` on the `users` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(255)`.
  - You are about to alter the column `photo` on the `users` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(250)`.

*/
-- DropIndex
DROP INDEX "users_email_status_role_isDeleted_os_browser_device_idx";

-- AlterTable
ALTER TABLE "users" ALTER COLUMN "name" SET DATA TYPE VARCHAR(120),
ALTER COLUMN "email" SET DATA TYPE VARCHAR(160),
ALTER COLUMN "password" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "os" SET DATA TYPE TEXT,
ALTER COLUMN "browser" SET DATA TYPE TEXT,
ALTER COLUMN "device" SET DATA TYPE TEXT,
ALTER COLUMN "photo" SET DATA TYPE VARCHAR(250);

-- CreateTable
CREATE TABLE "doctor_informations" (
    "id" SERIAL NOT NULL,
    "c_phone_number" VARCHAR(20) NOT NULL,
    "c_address" VARCHAR(300) NOT NULL,
    "degrees" VARCHAR(160) NOT NULL,
    "specialty" VARCHAR(120) NOT NULL,
    "hospital_name" VARCHAR(200) NOT NULL,
    "bmdc_reg_no" VARCHAR(24) NOT NULL,
    "latitude" DECIMAL(9,6),
    "longitude" DECIMAL(9,6),
    "user_id" TEXT NOT NULL,
    "is_deleted" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "doctor_informations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "doctor_informations_bmdc_reg_no_key" ON "doctor_informations"("bmdc_reg_no");

-- CreateIndex
CREATE UNIQUE INDEX "doctor_informations_user_id_key" ON "doctor_informations"("user_id");

-- CreateIndex
CREATE INDEX "doctor_informations_specialty_idx" ON "doctor_informations"("specialty");

-- CreateIndex
CREATE INDEX "doctor_informations_is_deleted_idx" ON "doctor_informations"("is_deleted");

-- CreateIndex
CREATE INDEX "doctor_informations_degrees_idx" ON "doctor_informations"("degrees");

-- CreateIndex
CREATE INDEX "users_email_status_role_isDeleted_idx" ON "users"("email", "status", "role", "isDeleted");

-- CreateIndex
CREATE INDEX "users_role_isDeleted_idx" ON "users"("role", "isDeleted");

-- AddForeignKey
ALTER TABLE "doctor_informations" ADD CONSTRAINT "doctor_informations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
