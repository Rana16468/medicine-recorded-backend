-- CreateTable
CREATE TABLE "allopathic_medicine" (
    "id" TEXT NOT NULL,
    "sl" TEXT,
    "name_of_the_pharmaceutical" TEXT NOT NULL,
    "brand_name" TEXT NOT NULL,
    "generic_name" TEXT,
    "strength" TEXT,
    "dosage_description" TEXT,
    "retail_price_tk" TEXT,
    "use_for" TEXT,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "allopathic_medicine_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "allopathic_medicine_brand_name_idx" ON "allopathic_medicine"("brand_name");

-- CreateIndex
CREATE INDEX "allopathic_medicine_generic_name_idx" ON "allopathic_medicine"("generic_name");

-- CreateIndex
CREATE INDEX "allopathic_medicine_name_of_the_pharmaceutical_idx" ON "allopathic_medicine"("name_of_the_pharmaceutical");
