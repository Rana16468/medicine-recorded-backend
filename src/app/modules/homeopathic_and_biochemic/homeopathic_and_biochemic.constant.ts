export const homeopathicAndBiochemicMedicineSearchableFields = [
  "pharmaceutical",
  "brandName",
  "genericNameAndStrength",
  "dosageForm",
] as const;

export const homeopathicAndBiochemicMedicineFilterableFields = [
  ...homeopathicAndBiochemicMedicineSearchableFields,
] as const;

export const homeopathicAndBiochemicMedicineSortableFields = [
  "id",
  "pharmaceutical",
  "brandName",
  "genericNameAndStrength",
  "dosageForm",
  "createdAt",
  "updatedAt",
] as const;
