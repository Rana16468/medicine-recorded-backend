-- CreateTable
CREATE TABLE "ayurvedic_medicine" (
    "id" SERIAL NOT NULL,
    "name_of_the_pharmaceutical" TEXT NOT NULL,
    "brand_name" TEXT NOT NULL,
    "dosage_description" TEXT,
    "generic_name_and_strength" TEXT,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ayurvedic_medicine_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ayurvedic_medicine_brand_name_idx" ON "ayurvedic_medicine"("brand_name");

-- CreateIndex
CREATE INDEX "ayurvedic_medicine_generic_name_and_strength_idx" ON "ayurvedic_medicine"("generic_name_and_strength");

-- CreateIndex
CREATE INDEX "ayurvedic_medicine_name_of_the_pharmaceutical_idx" ON "ayurvedic_medicine"("name_of_the_pharmaceutical");

-- CreateIndex
CREATE INDEX "ayurvedic_medicine_isDeleted_idx" ON "ayurvedic_medicine"("isDeleted");
