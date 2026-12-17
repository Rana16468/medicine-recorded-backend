import { z } from "zod";

const nullableOptionalString = z.string().trim().min(1).nullable().optional();

const toNullableTrimmedString = (value: unknown): string | null | undefined => {
  if (value === undefined) return undefined;
  if (value === null) return null;

  const trimmed = String(value).trim();
  return trimmed.length > 0 ? trimmed : null;
};

const homeopathicAndBiochemicMedicinePayload = z
  .object({
    pharmaceutical: z.string().trim().min(1),
    brandName: z.string().trim().min(1).default("N/A"),
    genericNameAndStrength: nullableOptionalString,
    dosageForm: nullableOptionalString,
  })
  .strict();

const mappedHomeopathicAndBiochemicMedicineArraySchema = z.preprocess(
  (value) => {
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
  },
  z.array(homeopathicAndBiochemicMedicinePayload).min(1).max(50_000),
);

const createHomeopathicAndBiochemicMedicineZodSchema = z.object({
  body: mappedHomeopathicAndBiochemicMedicineArraySchema,
});

const updateHomeopathicAndBiochemicMedicineZodSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
  body: homeopathicAndBiochemicMedicinePayload
    .partial()
    .refine(
      (payload) => Object.keys(payload).length > 0,
      "At least one field is required",
    ),
});

const getHomeopathicAndBiochemicMedicineByIdZodSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
});

const deleteHomeopathicAndBiochemicMedicineZodSchema =
  getHomeopathicAndBiochemicMedicineByIdZodSchema;

const HomeopathicAndBiochemicMedicineValidation = {
  createHomeopathicAndBiochemicMedicineZodSchema,
  updateHomeopathicAndBiochemicMedicineZodSchema,
  getHomeopathicAndBiochemicMedicineByIdZodSchema,
  deleteHomeopathicAndBiochemicMedicineZodSchema,
};

export default HomeopathicAndBiochemicMedicineValidation;
