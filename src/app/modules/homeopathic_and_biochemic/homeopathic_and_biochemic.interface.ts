import { Prisma } from "@prisma/client";

export type THomeopathicAndBiochemicMedicinePayload = Omit<
  Prisma.HomeopathicAndBiochemicMedicineCreateManyInput,
  "id" | "isDeleted" | "createdAt" | "updatedAt"
>;

export type THomeopathicAndBiochemicMedicineUpdatePayload =
  Partial<THomeopathicAndBiochemicMedicinePayload>;
