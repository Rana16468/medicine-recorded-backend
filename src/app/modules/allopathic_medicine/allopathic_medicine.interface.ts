import { Prisma } from "@prisma/client";

export type TAllopathicMedicinePayload = Omit<
  Prisma.AllopathicMedicineCreateManyInput,
  "id" | "isDeleted" | "createdAt" | "updatedAt"
>;

export type TAllopathicMedicineUpdatePayload =
  Partial<TAllopathicMedicinePayload>;
