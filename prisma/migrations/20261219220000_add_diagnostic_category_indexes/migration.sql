-- CreateIndex
CREATE INDEX "categories_isDeleted_idx" ON "categories"("isDeleted");

-- CreateIndex
CREATE INDEX "categories_name_idx" ON "categories"("name");

-- CreateIndex
CREATE INDEX "diagnostic_tests_name_bn_idx" ON "diagnostic_tests"("name_bn");

-- CreateIndex
CREATE INDEX "diagnostic_tests_price_basis_idx" ON "diagnostic_tests"("price_basis");

-- CreateIndex
CREATE INDEX "diagnostic_tests_isDeleted_idx" ON "diagnostic_tests"("isDeleted");

-- CreateIndex
CREATE INDEX "diagnostic_tests_isDeleted_category_id_idx" ON "diagnostic_tests"("isDeleted", "category_id");

-- CreateIndex
CREATE INDEX "diagnostic_tests_isDeleted_commonly_done_in_bangladesh_idx" ON "diagnostic_tests"("isDeleted", "commonly_done_in_bangladesh");
