import { Prisma } from "@prisma/client";

export type THerbalMedicinePayload = Omit<
  Prisma.HerbalMedicineCreateManyInput,
  "id" | "isDeleted" | "createdAt" | "updatedAt"
>;

export type THerbalMedicineUpdatePayload = Partial<THerbalMedicinePayload>;
