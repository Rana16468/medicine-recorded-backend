-- CreateEnum
CREATE TYPE "price_basis" AS ENUM ('dghs_fixed', 'estimate');

-- CreateTable
CREATE TABLE "categories" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "diagnostic_tests" (
    "id" SERIAL NOT NULL,
    "name_en" TEXT NOT NULL,
    "name_bn" TEXT NOT NULL,
    "category_id" INTEGER NOT NULL,
    "sample_or_modality" TEXT NOT NULL,
    "fasting_required" BOOLEAN NOT NULL DEFAULT false,
    "description_en" TEXT NOT NULL,
    "description_bn" TEXT NOT NULL,
    "commonly_done_in_bangladesh" BOOLEAN NOT NULL DEFAULT true,
    "govt_hospital_price_bdt" INTEGER,
    "dghs_fixed_price_private_bdt" INTEGER,
    "dghs_price_min_bdt" INTEGER,
    "dghs_price_max_bdt" INTEGER,
    "approx_private_price_bdt" INTEGER,
    "price_basis" "price_basis",
    "price_note" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "diagnostic_tests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "categories_name_key" ON "categories"("name");

-- CreateIndex
CREATE UNIQUE INDEX "diagnostic_tests_name_en_key" ON "diagnostic_tests"("name_en");

-- CreateIndex
CREATE INDEX "diagnostic_tests_category_id_idx" ON "diagnostic_tests"("category_id");

-- CreateIndex
CREATE INDEX "diagnostic_tests_commonly_done_in_bangladesh_idx" ON "diagnostic_tests"("commonly_done_in_bangladesh");

-- AddForeignKey
ALTER TABLE "diagnostic_tests" ADD CONSTRAINT "diagnostic_tests_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

