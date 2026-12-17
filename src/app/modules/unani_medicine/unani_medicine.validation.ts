import { z } from "zod";

const nullableOptionalString = z.string().trim().min(1).nullable().optional();

const toNullableTrimmedString = (value: unknown): string | null | undefined => {
  if (value === undefined) return undefined;
  if (value === null) return null;

  const trimmed = String(value).trim();
  return trimmed.length > 0 ? trimmed : null;
};

const unaniMedicinePayload = z
  .object({
    pharmaceutical: z.string().trim().min(1),
    brandName: z.string().trim().min(1).default("N/A"),
    genericNameAndStrength: nullableOptionalString,
    dosageForm: nullableOptionalString,
  })
  .strict();

const mappedUnaniMedicineArraySchema = z.preprocess((value) => {
  if (!Array.isArray(value)) return value;

  return value.map((item) => {
    if (!item || typeof item !== "object") return item;
    const raw = item as Record<string, unknown>;

    return {
      pharmaceutical: toNullableTrimmedString(raw.pharmaceutical) ?? "",
      brandName: toNullableTrimmedString(raw.brandName) ?? "N/A",
      genericNameAndStrength: toNullableTrimmedString(
        raw.genericNameAndStrength,
      ),
      dosageForm: toNullableTrimmedString(raw.dosageForm),
    };
  });
}, z.array(unaniMedicinePayload).min(1).max(50_000));

const createUnaniMedicineZodSchema = z.object({
  body: mappedUnaniMedicineArraySchema,
});

const updateUnaniMedicineZodSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
  body: unaniMedicinePayload
    .partial()
    .refine(
      (payload) => Object.keys(payload).length > 0,
      "At least one field is required",
    ),
});

const getUnaniMedicineByIdZodSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
});

const deleteUnaniMedicineZodSchema = getUnaniMedicineByIdZodSchema;

const UnaniMedicineValidation = {
  createUnaniMedicineZodSchema,
  updateUnaniMedicineZodSchema,
  getUnaniMedicineByIdZodSchema,
  deleteUnaniMedicineZodSchema,
};

export default UnaniMedicineValidation;
