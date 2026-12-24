export const diagnosticTestSearchableFields = [
  "nameEn",
  "nameBn",
  "sampleOrModality",
  "descriptionEn",
  "descriptionBn",
] as const;

export const diagnosticTestFilterableFields = [
  "nameEn",
  "nameBn",
  "sampleOrModality",
  "categoryId",
  "priceBasis",
] as const;

export const diagnosticTestSortableFields = [
  "id",
  "nameEn",
  "nameBn",
  "categoryId",
  "sampleOrModality",
  "fastingRequired",
  "commonlyDoneInBangladesh",
  "govtHospitalPriceBdt",
  "dghsFixedPricePrivateBdt",
  "dghsPriceMinBdt",
  "dghsPriceMaxBdt",
  "approxPrivatePriceBdt",
  "priceBasis",
  "createdAt",
  "updatedAt",
] as const;