import { z } from "zod";

const nullableOptionalString = z.string().trim().min(1).nullable().optional();

const toNullableTrimmedString = (val: unknown): string | null | undefined => {
  if (val === undefined) return undefined;
  if (val === null) return null;
  const str = String(val).trim();
  return str.length > 0 ? str : null;
};

const medicinePayload = z
  .object({
    pharmaceutical: z.string().trim().min(1),
    brandName: z.string().trim().min(1).default("N/A"),
    genericName: nullableOptionalString,
    strength: nullableOptionalString,
    dosageForm: nullableOptionalString,
    retailPriceTk: nullableOptionalString,
  })
  .strict();

const mappedMedicineArraySchema = z.preprocess((val) => {
  if (!Array.isArray(val)) return val;

  return val.map((item) => {
    if (!item || typeof item !== "object") return item;
    const raw = item as Record<string, unknown>;

    return {
      pharmaceutical: toNullableTrimmedString(raw.pharmaceutical) ?? "",
      brandName: toNullableTrimmedString(raw.brandName) ?? "N/A",
      genericName: toNullableTrimmedString(raw.genericName),
      strength: toNullableTrimmedString(raw.strength),
      dosageForm: toNullableTrimmedString(raw.dosageForm),
      retailPriceTk: toNullableTrimmedString(raw.retailPriceTk),
    };
  });
}, z.array(medicinePayload).min(1).max(50_000));

const createAllopathicMedicineZodSchema = z.object({
  body: mappedMedicineArraySchema,
});

const updateAllopathicMedicineZodSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
  body: medicinePayload
    .partial()
    .refine(
      (payload) => Object.keys(payload).length > 0,
      "At least one field is required",
    ),
});

const getAllopathicMedicineByIdZodSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
});

const deleteAllopathicMedicineZodSchema = getAllopathicMedicineByIdZodSchema;

const AllopathicMedicineValidation = {
  createAllopathicMedicineZodSchema,
  updateAllopathicMedicineZodSchema,
  getAllopathicMedicineByIdZodSchema,
  deleteAllopathicMedicineZodSchema,
};

export default AllopathicMedicineValidation;