-- Add missing diagnostic soft-delete fields before indexing them
ALTER TABLE "categories"
ADD COLUMN IF NOT EXISTS "isDeleted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP(3) NOT NULL;

ALTER TABLE "diagnostic_tests"
ADD COLUMN IF NOT EXISTS "isDeleted" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE INDEX IF NOT EXISTS "categories_isDeleted_idx" ON "categories"("isDeleted");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "categories_name_idx" ON "categories"("name");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "diagnostic_tests_name_bn_idx" ON "diagnostic_tests"("name_bn");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "diagnostic_tests_price_basis_idx" ON "diagnostic_tests"("price_basis");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "diagnostic_tests_isDeleted_idx" ON "diagnostic_tests"("isDeleted");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "diagnostic_tests_isDeleted_category_id_idx" ON "diagnostic_tests"("isDeleted", "category_id");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "diagnostic_tests_isDeleted_commonly_done_in_bangladesh_idx" ON "diagnostic_tests"("isDeleted", "commonly_done_in_bangladesh");
