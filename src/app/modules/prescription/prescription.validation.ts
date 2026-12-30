
import { z } from "zod";


const medicineSchema = z.object({
    medicineId: z.number().int().positive(),
    frequency: z.string({ error: "frequency is required" }),
    mealTiming: z.string({ error: "mealTiming is required" }),
    duration: z.string({ error: "duration is required" })
});

const testSchema = z.object({
    testId: z.number().int().positive(),

});


const unmatchedMedicineSchema = z.object({
    medicineName: z.string().trim().min(1).max(200),
    frequency: z.string({ error: "frequency is required" }),
    mealTiming: z.string({ error: "mealTiming is required" }),
    duration: z.string({ error: "duration is required" })
});

const unmatchedTestSchema = z.object({
    testName: z.string().trim().min(1).max(200),
});

const createPrescriptionSchema = z.object({
    body: z.object({

        prescription: z.object({
            pName: z.string({ error: "name is required" }),
            pAge: z.int({ error: "age is requiresd" }),
            phone: z.string({ error: "phone number is required" }),
            clinicalnotes: z.string().optional()
        }),
        allopathic: z.array(medicineSchema).default([]),

        ayurvedic: z.array(medicineSchema).default([]),

        homeo: z.array(medicineSchema).default([]),

        unani: z.array(medicineSchema).default([]),

        herbal: z.array(medicineSchema).default([]),

        tests: z.array(testSchema).default([]),

        rxUnmatchedMedicines: z
            .array(unmatchedMedicineSchema)
            .default([]),

        rxUnmatchedTests: z
            .array(unmatchedTestSchema)
            .default([]),
    })
});

const medicineUpdateSchema = z.object({
    id: z.number().int().positive().optional(),
    medicineId: z.number().int().positive(),
    frequency: z.string({ error: "frequency is required" }),
    mealTiming: z.string({ error: "mealTiming is required" }),
    duration: z.string({ error: "duration is required" })
});

const unmatchedMedicineUpdateSchema = z.object({
    id: z.number().int().positive().optional(),
    medicineName: z.string().trim().min(1).max(200),
    frequency: z.string({ error: "frequency is required" }),
    mealTiming: z.string({ error: "mealTiming is required" }),
    duration: z.string({ error: "duration is required" })
});

const updatePrescriptionSchema = z.object({
    body: z.object({
        prescription: z.object({
            pName: z.string({ error: "name is required" }).optional(),
            pAge: z.int({ error: "age is required" }).optional(),
            phone: z.string({ error: "phone number is required" }).optional(),
            clinicalnotes: z.string().optional()
        }).optional(),
        allopathic: z.array(medicineUpdateSchema).optional(),
        ayurvedic: z.array(medicineUpdateSchema).optional(),
        homeo: z.array(medicineUpdateSchema).optional(),
        unani: z.array(medicineUpdateSchema).optional(),
        herbal: z.array(medicineUpdateSchema).optional(),
        tests: z.array(testSchema).optional(),
        rxUnmatchedMedicines: z
            .array(unmatchedMedicineUpdateSchema)
            .optional(),
        rxUnmatchedTests: z
            .array(unmatchedTestSchema)
            .optional(),
    })
});

const PrescriptionValidation = {
    createPrescriptionSchema,
    updatePrescriptionSchema
};

export type CreatePrescriptionPayload =
    z.infer<typeof createPrescriptionSchema>["body"];

export type UpdatePrescriptionPayload =
    z.infer<typeof updatePrescriptionSchema>["body"];

export default PrescriptionValidation


