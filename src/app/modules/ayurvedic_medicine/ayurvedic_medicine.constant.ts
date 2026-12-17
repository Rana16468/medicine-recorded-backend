export const ayurvedicMedicineSearchableFields = [
  "pharmaceutical",
  "brandName",
  "genericNameAndStrength",
  "dosageForm",
] as const;

export const ayurvedicMedicineFilterableFields = [
  ...ayurvedicMedicineSearchableFields,
] as const;

export const ayurvedicMedicineSortableFields = [
  "id",
  "pharmaceutical",
  "brandName",
  "genericNameAndStrength",
  "dosageForm",
  "createdAt",
  "updatedAt",
] as const;
