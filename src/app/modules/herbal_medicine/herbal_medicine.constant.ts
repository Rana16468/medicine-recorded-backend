export const herbalMedicineSearchableFields = [
  "pharmaceutical",
  "brandName",
  "genericNameAndStrength",
  "dosageForm",
] as const;

export const herbalMedicineFilterableFields = [
  ...herbalMedicineSearchableFields,
] as const;

export const herbalMedicineSortableFields = [
  "id",
  "pharmaceutical",
  "brandName",
  "genericNameAndStrength",
  "dosageForm",
  "createdAt",
  "updatedAt",
] as const;
