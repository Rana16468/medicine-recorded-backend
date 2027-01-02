export const allopathicMedicineSearchableFields = [
  "pharmaceutical",
  "brandName",
  "genericName",
  "strength",
  "dosageForm",
  "retailPriceTk",
] as const;

export const allopathicMedicineFilterableFields = [
  ...allopathicMedicineSearchableFields,
] as const;

export const allopathicMedicineSortableFields = [
  "id",
  "pharmaceutical",
  "brandName",
  "genericName",
  "strength",
  "dosageForm",
  "retailPriceTk",
  "createdAt",
  "updatedAt",
] as const;

