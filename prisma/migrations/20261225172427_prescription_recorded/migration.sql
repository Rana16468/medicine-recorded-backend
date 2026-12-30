-- CreateTable
CREATE TABLE "rx_allopathic" (
    "id" SERIAL NOT NULL,
    "prescription_id" INTEGER NOT NULL,
    "medicine_id" INTEGER NOT NULL,

    CONSTRAINT "rx_allopathic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rx_ayurvedic" (
    "id" SERIAL NOT NULL,
    "prescription_id" INTEGER NOT NULL,
    "medicine_id" INTEGER NOT NULL,

    CONSTRAINT "rx_ayurvedic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rx_herbal" (
    "id" SERIAL NOT NULL,
    "prescription_id" INTEGER NOT NULL,
    "medicine_id" INTEGER NOT NULL,

    CONSTRAINT "rx_herbal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rx_homeo" (
    "id" SERIAL NOT NULL,
    "prescription_id" INTEGER NOT NULL,
    "medicine_id" INTEGER NOT NULL,

    CONSTRAINT "rx_homeo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rx_unani" (
    "id" SERIAL NOT NULL,
    "prescription_id" INTEGER NOT NULL,
    "medicine_id" INTEGER NOT NULL,

    CONSTRAINT "rx_unani_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rx_tests" (
    "id" SERIAL NOT NULL,
    "prescription_id" INTEGER NOT NULL,
    "test_id" INTEGER NOT NULL,

    CONSTRAINT "rx_tests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rx_unmatched_medicines" (
    "id" SERIAL NOT NULL,
    "medicine_name" VARCHAR(200) NOT NULL,
    "prescription_id" INTEGER NOT NULL,

    CONSTRAINT "rx_unmatched_medicines_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rx_unmatched_tests" (
    "id" SERIAL NOT NULL,
    "test_name" VARCHAR(200) NOT NULL,
    "prescription_id" INTEGER NOT NULL,

    CONSTRAINT "rx_unmatched_tests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "rx_allopathic_medicine_id_idx" ON "rx_allopathic"("medicine_id");

-- CreateIndex
CREATE INDEX "rx_allopathic_prescription_id_idx" ON "rx_allopathic"("prescription_id");

-- CreateIndex
CREATE UNIQUE INDEX "rx_allopathic_prescription_id_medicine_id_key" ON "rx_allopathic"("prescription_id", "medicine_id");

-- CreateIndex
CREATE INDEX "rx_ayurvedic_medicine_id_idx" ON "rx_ayurvedic"("medicine_id");

-- CreateIndex
CREATE INDEX "rx_ayurvedic_prescription_id_idx" ON "rx_ayurvedic"("prescription_id");

-- CreateIndex
CREATE UNIQUE INDEX "rx_ayurvedic_prescription_id_medicine_id_key" ON "rx_ayurvedic"("prescription_id", "medicine_id");

-- CreateIndex
CREATE INDEX "rx_herbal_medicine_id_idx" ON "rx_herbal"("medicine_id");

-- CreateIndex
CREATE INDEX "rx_herbal_prescription_id_idx" ON "rx_herbal"("prescription_id");

-- CreateIndex
CREATE UNIQUE INDEX "rx_herbal_prescription_id_medicine_id_key" ON "rx_herbal"("prescription_id", "medicine_id");

-- CreateIndex
CREATE INDEX "rx_homeo_medicine_id_idx" ON "rx_homeo"("medicine_id");

-- CreateIndex
CREATE INDEX "rx_homeo_prescription_id_idx" ON "rx_homeo"("prescription_id");

-- CreateIndex
CREATE UNIQUE INDEX "rx_homeo_prescription_id_medicine_id_key" ON "rx_homeo"("prescription_id", "medicine_id");

-- CreateIndex
CREATE INDEX "rx_unani_medicine_id_idx" ON "rx_unani"("medicine_id");

-- CreateIndex
CREATE INDEX "rx_unani_prescription_id_idx" ON "rx_unani"("prescription_id");

-- CreateIndex
CREATE UNIQUE INDEX "rx_unani_prescription_id_medicine_id_key" ON "rx_unani"("prescription_id", "medicine_id");

-- CreateIndex
CREATE INDEX "rx_tests_test_id_idx" ON "rx_tests"("test_id");

-- CreateIndex
CREATE INDEX "rx_tests_prescription_id_idx" ON "rx_tests"("prescription_id");

-- CreateIndex
CREATE UNIQUE INDEX "rx_tests_prescription_id_test_id_key" ON "rx_tests"("prescription_id", "test_id");

-- CreateIndex
CREATE INDEX "rx_unmatched_medicines_medicine_name_idx" ON "rx_unmatched_medicines"("medicine_name");

-- CreateIndex
CREATE INDEX "rx_unmatched_medicines_prescription_id_idx" ON "rx_unmatched_medicines"("prescription_id");

-- CreateIndex
CREATE UNIQUE INDEX "rx_unmatched_medicines_prescription_id_medicine_name_key" ON "rx_unmatched_medicines"("prescription_id", "medicine_name");

-- CreateIndex
CREATE INDEX "rx_unmatched_tests_test_name_idx" ON "rx_unmatched_tests"("test_name");

-- CreateIndex
CREATE INDEX "rx_unmatched_tests_prescription_id_idx" ON "rx_unmatched_tests"("prescription_id");

-- CreateIndex
CREATE UNIQUE INDEX "rx_unmatched_tests_prescription_id_test_name_key" ON "rx_unmatched_tests"("prescription_id", "test_name");

-- AddForeignKey
ALTER TABLE "rx_allopathic" ADD CONSTRAINT "rx_allopathic_prescription_id_fkey" FOREIGN KEY ("prescription_id") REFERENCES "prescriptions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_allopathic" ADD CONSTRAINT "rx_allopathic_medicine_id_fkey" FOREIGN KEY ("medicine_id") REFERENCES "allopathic_medicine"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_ayurvedic" ADD CONSTRAINT "rx_ayurvedic_prescription_id_fkey" FOREIGN KEY ("prescription_id") REFERENCES "prescriptions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_ayurvedic" ADD CONSTRAINT "rx_ayurvedic_medicine_id_fkey" FOREIGN KEY ("medicine_id") REFERENCES "ayurvedic_medicine"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_herbal" ADD CONSTRAINT "rx_herbal_prescription_id_fkey" FOREIGN KEY ("prescription_id") REFERENCES "prescriptions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_herbal" ADD CONSTRAINT "rx_herbal_medicine_id_fkey" FOREIGN KEY ("medicine_id") REFERENCES "herbal_medicine"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_homeo" ADD CONSTRAINT "rx_homeo_prescription_id_fkey" FOREIGN KEY ("prescription_id") REFERENCES "prescriptions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_homeo" ADD CONSTRAINT "rx_homeo_medicine_id_fkey" FOREIGN KEY ("medicine_id") REFERENCES "homeopathic_and_biochemic"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_unani" ADD CONSTRAINT "rx_unani_prescription_id_fkey" FOREIGN KEY ("prescription_id") REFERENCES "prescriptions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_unani" ADD CONSTRAINT "rx_unani_medicine_id_fkey" FOREIGN KEY ("medicine_id") REFERENCES "unani_medicine"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_tests" ADD CONSTRAINT "rx_tests_prescription_id_fkey" FOREIGN KEY ("prescription_id") REFERENCES "prescriptions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_tests" ADD CONSTRAINT "rx_tests_test_id_fkey" FOREIGN KEY ("test_id") REFERENCES "diagnostic_tests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_unmatched_medicines" ADD CONSTRAINT "rx_unmatched_medicines_prescription_id_fkey" FOREIGN KEY ("prescription_id") REFERENCES "prescriptions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rx_unmatched_tests" ADD CONSTRAINT "rx_unmatched_tests_prescription_id_fkey" FOREIGN KEY ("prescription_id") REFERENCES "prescriptions"("id") ON DELETE CASCADE ON UPDATE CASCADE;
