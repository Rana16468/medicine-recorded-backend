import { Prisma } from "@prisma/client";


export type TUpsertDoctorInfoInput = {
    name?: string;
    cPhoneNumber?: string;
    cAddress?: string;
    degrees?: string;
    specialty?: string | null;
    hospitalName?: string | null;
    bmdcRegNo?: string;
    latitude?: Prisma.Decimal | number | string | null;
    longitude?: Prisma.Decimal | number | string | null;
};

export const DOCTOR_SELECT = {
    id: true,
    cPhoneNumber: true,
    cAddress: true,
    degrees: true,
    specialty: true,
    hospitalName: true,
    bmdcRegNo: true,
    latitude: true,
    longitude: true,
    userId: true,
    updatedAt: true,
} satisfies Prisma.DoctorInformationsSelect;