CREATE TABLE IF NOT EXISTS "unani_medicine" (
    "id" SERIAL NOT NULL,
    "name_of_the_pharmaceutical" TEXT NOT NULL,
    "brand_name" TEXT NOT NULL,
    "dosage_description" TEXT,
    "generic_name_and_strength" TEXT,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "unani_medicine_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "unani_medicine_brand_name_idx" ON "unani_medicine"("brand_name");
CREATE INDEX IF NOT EXISTS "unani_medicine_generic_name_and_strength_idx" ON "unani_medicine"("generic_name_and_strength");
CREATE INDEX IF NOT EXISTS "unani_medicine_name_of_the_pharmaceutical_idx" ON "unani_medicine"("name_of_the_pharmaceutical");
CREATE INDEX IF NOT EXISTS "unani_medicine_isDeleted_idx" ON "unani_medicine"("isDeleted");