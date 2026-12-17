CREATE TABLE "homeopathic_and_biochemic" (
    "id" SERIAL NOT NULL,
    "name_of_the_pharmaceutical" TEXT NOT NULL,
    "brand_name" TEXT NOT NULL,
    "dosage_description" TEXT,
    "generic_name_and_strength" TEXT,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "homeopathic_and_biochemic_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "homeopathic_and_biochemic_brand_name_idx" ON "homeopathic_and_biochemic"("brand_name");
CREATE INDEX "homeopathic_and_biochemic_generic_name_and_strength_idx" ON "homeopathic_and_biochemic"("generic_name_and_strength");
CREATE INDEX "homeopathic_and_biochemic_name_of_the_pharmaceutical_idx" ON "homeopathic_and_biochemic"("name_of_the_pharmaceutical");
CREATE INDEX "homeopathic_and_biochemic_isDeleted_idx" ON "homeopathic_and_biochemic"("isDeleted");