export const unaniMedicineSearchableFields = [
  "pharmaceutical",
  "brandName",
  "genericNameAndStrength",
  "dosageForm",
] as const;

export const unaniMedicineFilterableFields = [
  ...unaniMedicineSearchableFields,
] as const;

export const unaniMedicineSortableFields = [
  "id",
  "pharmaceutical",
  "brandName",
  "genericNameAndStrength",
  "dosageForm",
  "createdAt",
  "updatedAt",
] as const;
