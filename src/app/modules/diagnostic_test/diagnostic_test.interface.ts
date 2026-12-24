import { PriceBasis, Prisma } from "@prisma/client";

export type TDiagnosticTestCreatePayload = {
  id?: number;
  name_en: string;
  name_bn: string;
  category: string;
  sample_or_modality: string;
  fasting_required?: boolean;
  description_en: string;
  description_bn: string;
  commonly_done_in_bangladesh?: boolean;
  govt_hospital_price_bdt?: number | null;
  dghs_fixed_price_private_bdt?: number | null;
  dghs_price_range_private_bdt?: [number, number] | null;
  approx_private_price_bdt?: number | null;
  price_basis?: PriceBasis | null;
  price_note?: string | null;
};

export type TDiagnosticTestUpdatePayload =
  Omit<Partial<TDiagnosticTestCreatePayload>, "id">;

export type TDiagnosticTestCreateData =
  Prisma.DiagnosticTestUncheckedCreateInput;

export type TDiagnosticTestUpdateData =
  Prisma.DiagnosticTestUncheckedUpdateInput;