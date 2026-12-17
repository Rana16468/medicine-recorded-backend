import { Prisma } from "@prisma/client";

export type TAyurvedicMedicinePayload = Omit<
  Prisma.AyurvedicMedicineCreateManyInput,
  "id" | "isDeleted" | "createdAt" | "updatedAt"
>;

export type TAyurvedicMedicineUpdatePayload =
  Partial<TAyurvedicMedicinePayload>;
