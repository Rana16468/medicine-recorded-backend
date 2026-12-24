import { z } from "zod";

const nullableOptionalString = z.string().trim().min(1).nullable().optional();
const nullableOptionalInt = z
  .number()
  .int()
  .nonnegative()
  .nullable()
  .optional();

const diagnosticTestPayload = z
  .object({
    name_en: z.string().trim().min(1),
    name_bn: z.string().trim().min(1),
    category: z.string().trim().min(1),
    sample_or_modality: z.string().trim().min(1),
    fasting_required: z.boolean().optional(),
    description_en: z.string().trim().min(1),
    description_bn: z.string().trim().min(1),
    commonly_done_in_bangladesh: z.boolean().optional(),
    govt_hospital_price_bdt: nullableOptionalInt,
    dghs_fixed_price_private_bdt: nullableOptionalInt,
    dghs_price_range_private_bdt: z
      .tuple([
        z.number().int().nonnegative(),
        z.number().int().nonnegative(),
      ])
      .nullable()
      .optional(),
    approx_private_price_bdt: nullableOptionalInt,
    price_basis: z.enum(["dghs_fixed", "estimate"]).nullable().optional(),
    price_note: nullableOptionalString,
  })
  .strict();

const createDiagnosticTestPayload = diagnosticTestPayload.extend({
  id: z.number().int().positive().optional(),
});

const createDiagnosticTestZodSchema = z.object({
  body: z.union([
    createDiagnosticTestPayload,
    z.array(createDiagnosticTestPayload).min(1).max(50_000),
  ]),
});

const updateDiagnosticTestZodSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
  body: diagnosticTestPayload
    .partial()
    .refine(
      (payload) => Object.keys(payload).length > 0,
      "At least one field is required",
    ),
});

const getDiagnosticTestByIdZodSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
});

const deleteDiagnosticTestZodSchema = getDiagnosticTestByIdZodSchema;

const DiagnosticTestValidation = {
  createDiagnosticTestZodSchema,
  updateDiagnosticTestZodSchema,
  getDiagnosticTestByIdZodSchema,
  deleteDiagnosticTestZodSchema,
};

export default DiagnosticTestValidation;