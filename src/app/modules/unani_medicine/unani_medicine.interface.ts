import { Prisma } from "@prisma/client";

export type TUnaniMedicinePayload = Omit<
  Prisma.UnaniMedicineCreateManyInput,
  "id" | "isDeleted" | "createdAt" | "updatedAt"
>;

export type TUnaniMedicineUpdatePayload = Partial<TUnaniMedicinePayload>;
