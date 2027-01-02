import catchError from '../../errors/catchError';
import { prisma } from '../../../prisma';
import type {
    CreatePrescriptionPayload,
    UpdatePrescriptionPayload
} from './prescription.validation';
import { meta, QueryBuilder, QueryParams } from '../../builder/QueryBuilder';
import { Prisma } from '@prisma/client';
import AppError from '../../errors/AppError';
import httpStatus from 'http-status';

const uniqueIds = (items: Array<{ medicineId: number }>) =>
    [...new Set(items.map(({ medicineId }) => medicineId))];

type MedicineUpdateItem = {
    id?: number;
    medicineId: number;
    frequency: string;
    mealTiming: string;
    duration: string;
};

type UnmatchedMedicineUpdateItem = {
    id?: number;
    medicineName: string;
    frequency: string;
    mealTiming: string;
    duration: string;
};

const createNewPrescriptionIntoDb = async (
    payload: CreatePrescriptionPayload,
    userId: string,
) => {
    try {
        const {
            prescription: { pName, pAge, phone, clinicalnotes },
            allopathic = [],
            ayurvedic = [],
            homeo = [],
            unani = [],
            herbal = [],
            tests = [],
            rxUnmatchedMedicines = [],
            rxUnmatchedTests = [],
        } = payload;

        const allopathicIds = uniqueIds(allopathic);
        const ayurvedicIds = uniqueIds(ayurvedic);
        const homeoIds = uniqueIds(homeo);
        const unaniIds = uniqueIds(unani);
        const herbalIds = uniqueIds(herbal);

        const testIds = [
            ...new Set(tests.map(({ testId }) => testId)),
        ];

        const unmatchedMedicines = [
            ...new Set(
                rxUnmatchedMedicines.map(({ medicineName }) =>
                    medicineName.trim(),
                ),
            ),
        ].filter(Boolean);

        const unmatchedTests = [
            ...new Set(
                rxUnmatchedTests.map(({ testName }) =>
                    testName.trim(),
                ),
            ),
        ].filter(Boolean);

        await prisma.prescription.create({
            data: {
                userId,

                // Patient information
                pName,
                pAge,
                phone,
                clinicalnotes,

                // Allopathic Medicines
                allopathic: {
                    create: allopathicIds.map((medicineId) => {
                        const item = allopathic.find(
                            (medicine) => medicine.medicineId === medicineId
                        )!;

                        return {
                            medicine: { connect: { id: medicineId } },
                            frequency: item.frequency,
                            mealTiming: item.mealTiming,
                            duration: item.duration,
                        };
                    }),
                },

                // Ayurvedic Medicines
                ayurvedic: {
                    create: ayurvedicIds.map((medicineId) => {
                        const item = ayurvedic.find(
                            (medicine) => medicine.medicineId === medicineId
                        )!;

                        return {
                            medicine: { connect: { id: medicineId } },
                            frequency: item.frequency,
                            mealTiming: item.mealTiming,
                            duration: item.duration,
                        };
                    }),
                },

                // Homeopathic Medicines
                homeo: {
                    create: homeoIds.map((medicineId) => {
                        const item = homeo.find(
                            (medicine) => medicine.medicineId === medicineId
                        )!;

                        return {
                            medicine: { connect: { id: medicineId } },
                            frequency: item.frequency,
                            mealTiming: item.mealTiming,
                            duration: item.duration,
                        };
                    }),
                },

                // Unani Medicines
                unani: {
                    create: unaniIds.map((medicineId) => {
                        const item = unani.find(
                            (medicine) => medicine.medicineId === medicineId
                        )!;

                        return {
                            medicine: { connect: { id: medicineId } },
                            frequency: item.frequency,
                            mealTiming: item.mealTiming,
                            duration: item.duration,
                        };
                    }),
                },

                // Herbal Medicines
                herbal: {
                    create: herbalIds.map((medicineId) => {
                        const item = herbal.find(
                            (medicine) => medicine.medicineId === medicineId
                        )!;

                        return {
                            medicine: { connect: { id: medicineId } },
                            frequency: item.frequency,
                            mealTiming: item.mealTiming,
                            duration: item.duration,
                        };
                    }),
                },

                // Diagnostic Tests
                tests: {
                    create: testIds.map((testId) => ({
                        test: { connect: { id: testId } },
                    })),
                },

                // Unmatched Medicines
                rxUnmatchedMedicines: {
                    create: rxUnmatchedMedicines.map((item) => ({
                        medicineName: item.medicineName.trim(),
                        frequency: item.frequency,
                        mealTiming: item.mealTiming,
                        duration: item.duration,
                    })),
                },

                // Unmatched Tests
                rxUnmatchedTests: {
                    create: unmatchedTests.map((testName) => ({
                        testName,
                    })),
                },
            },

            include: {
                allopathic: { include: { medicine: true } },
                ayurvedic: { include: { medicine: true } },
                homeo: { include: { medicine: true } },
                unani: { include: { medicine: true } },
                herbal: { include: { medicine: true } },
                tests: { include: { test: true } },
                rxUnmatchedMedicines: true,
                rxUnmatchedTests: true,
            },
        });

        return {
            status: true,
            message: 'Successfully recorded',
        };
    } catch (error) {
        throw catchError(error);
    }
};

const updatePrescriptionIntoDb = async (
    prescriptionId: number,
    payload: UpdatePrescriptionPayload,
    userId: string,
) => {
    try {
        return await prisma.$transaction(async (tx) => {
            const prescription = await tx.prescription.findUnique({
                where: { id: prescriptionId },
                select: {
                    userId: true,
                },
            });

            if (!prescription) {
                throw new AppError(
                    httpStatus.NOT_FOUND,
                    "Prescription not found"
                );
            }

            if (prescription.userId !== userId) {
                throw new AppError(
                    httpStatus.FORBIDDEN,
                    "You do not have permission to edit this prescription"
                );
            }

            const {
                prescription: prescriptionUpdates,
                allopathic,
                ayurvedic,
                homeo,
                unani,
                herbal,
                tests,
                rxUnmatchedMedicines,
                rxUnmatchedTests,
            } = payload;

            await tx.prescription.update({
                where: { id: prescriptionId },
                data: {
                    pName: prescriptionUpdates?.pName,
                    pAge: prescriptionUpdates?.pAge,
                    phone: prescriptionUpdates?.phone,
                    clinicalnotes: prescriptionUpdates?.clinicalnotes,
                },
            });

            if (allopathic) {
                await tx.rxAllopathic.deleteMany({ where: { prescriptionId } });
                await tx.rxAllopathic.createMany({
                    data: allopathic.map((item) => ({
                        prescriptionId,
                        medicineId: item.medicineId,
                        frequency: item.frequency,
                        mealTiming: item.mealTiming,
                        duration: item.duration,
                    })),
                });
            }

            if (ayurvedic) {
                await tx.rxAyurvedic.deleteMany({ where: { prescriptionId } });
                await tx.rxAyurvedic.createMany({
                    data: ayurvedic.map((item) => ({
                        prescriptionId,
                        medicineId: item.medicineId,
                        frequency: item.frequency,
                        mealTiming: item.mealTiming,
                        duration: item.duration,
                    })),
                });
            }

            if (homeo) {
                await tx.rxHomeo.deleteMany({ where: { prescriptionId } });
                await tx.rxHomeo.createMany({
                    data: homeo.map((item) => ({
                        prescriptionId,
                        medicineId: item.medicineId,
                        frequency: item.frequency,
                        mealTiming: item.mealTiming,
                        duration: item.duration,
                    })),
                });
            }

            if (unani) {
                await tx.rxUnani.deleteMany({ where: { prescriptionId } });
                await tx.rxUnani.createMany({
                    data: unani.map((item) => ({
                        prescriptionId,
                        medicineId: item.medicineId,
                        frequency: item.frequency,
                        mealTiming: item.mealTiming,
                        duration: item.duration,
                    })),
                });
            }

            if (herbal) {
                await tx.rxHerbal.deleteMany({ where: { prescriptionId } });
                await tx.rxHerbal.createMany({
                    data: herbal.map((item) => ({
                        prescriptionId,
                        medicineId: item.medicineId,
                        frequency: item.frequency,
                        mealTiming: item.mealTiming,
                        duration: item.duration,
                    })),
                });
            }

            if (rxUnmatchedMedicines) {
                await tx.rxUnmatchedMedicine.deleteMany({
                    where: { prescriptionId },
                });
                await tx.rxUnmatchedMedicine.createMany({
                    data: rxUnmatchedMedicines.map((item) => ({
                        prescriptionId,
                        medicineName: item.medicineName.trim(),
                        frequency: item.frequency,
                        mealTiming: item.mealTiming,
                        duration: item.duration,
                    })),
                });
            }

            if (tests) {
                await tx.rxTest.deleteMany({ where: { prescriptionId } });
                await tx.rxTest.createMany({
                    data: tests.map(({ testId }) => ({
                        prescriptionId,
                        testId,
                    })),
                    skipDuplicates: true,
                });
            }

            if (rxUnmatchedTests) {
                await tx.rxUnmatchedTest.deleteMany({
                    where: { prescriptionId },
                });
                await tx.rxUnmatchedTest.createMany({
                    data: rxUnmatchedTests.map(({ testName }) => ({
                        prescriptionId,
                        testName: testName.trim(),
                    })),
                    skipDuplicates: true,
                });
            }

            return {
                status: true,
                message: 'Prescription updated successfully',
            };
        });
    } catch (error) {
        throw catchError(error);
    }
};

const deletePrescriptionIntoDb = async (
    prescriptionId: number,
    userId: string,
) => {
    try {
        return await prisma.$transaction(async (tx) => {

            const prescription = await tx.prescription.findFirst({
                where: {
                    id: prescriptionId,
                    userId,
                },
                select: { id: true },
            });

            if (!prescription) {
                throw new Error('Prescription not found or unauthorized.');
            }


            await Promise.all([
                tx.rxAllopathic.deleteMany({ where: { prescriptionId } }),
                tx.rxAyurvedic.deleteMany({ where: { prescriptionId } }),
                tx.rxHomeo.deleteMany({ where: { prescriptionId } }),
                tx.rxUnani.deleteMany({ where: { prescriptionId } }),
                tx.rxHerbal.deleteMany({ where: { prescriptionId } }),
                tx.rxTest.deleteMany({ where: { prescriptionId } }),
                tx.rxUnmatchedMedicine.deleteMany({ where: { prescriptionId } }),
                tx.rxUnmatchedTest.deleteMany({ where: { prescriptionId } }),
            ]);



            return {
                message: 'Prescription and all related data deleted successfully.',
            };
        });
    } catch (error) {
        throw catchError(error);
    }
};



const findByAllPrescriptionIntoDb = async (
    query: QueryParams,
    userId: string
) => {
    try {
        const { startDate, endDate, ...otherQuery } = query as QueryParams & {
            startDate?: string;
            endDate?: string;
        };

        const queryBuilder = new QueryBuilder(otherQuery)
            .search(["pName", "phone"])
            .scope({ userId })
            .build("createdAt", ["createdAt", "pName", "pAge"]);

        const where = queryBuilder.where as Prisma.PrescriptionWhereInput;

        // Date-wise filtering using createdAt
        if (startDate || endDate) {
            const createdAt: Prisma.DateTimeFilter = {};

            if (startDate) {
                const start = new Date(`${startDate}T00:00:00.000Z`);

                if (isNaN(start.getTime())) {
                    throw new AppError(400, "Invalid startDate format!");
                }

                createdAt.gte = start;
            }

            if (endDate) {
                const end = new Date(`${endDate}T00:00:00.000Z`);

                if (isNaN(end.getTime())) {
                    throw new AppError(400, "Invalid endDate format!");
                }

                // Include the entire end date
                end.setUTCDate(end.getUTCDate() + 1);

                createdAt.lt = end;
            }

            where.createdAt = createdAt;
        }

        const [data, total] = await Promise.all([
            prisma.prescription.findMany({
                where,
                orderBy:
                    queryBuilder.orderBy as Prisma.PrescriptionOrderByWithRelationInput,
                skip: queryBuilder.skip,
                take: queryBuilder.take,
                select: {
                    id: true,
                    pName: true,
                    pAge: true,
                    phone: true,
                    publicToken:true,
                    createdAt: true,
                    updatedAt: true,
                },
            }),

            prisma.prescription.count({ where }),
        ]);

        return {
            meta: meta(total, queryBuilder),
            data
        };

    } catch (error) {
        throw catchError(error);
    }
};



const findBySpecificPrescriptionIntoDb = async (
    prescriptionId: number
) => {
    try {
        return await prisma.prescription.findFirstOrThrow({
            where: {
                id: prescriptionId
            },
            select: {
                id: true,
                pName: true,
                pAge: true,
                phone: true,
                clinicalnotes: true,
                publicToken:true, 
                createdAt: true,
                updatedAt: true,

                user: {
                    select: {
                        name: true,
                        doctorInfo: {
                            select: {
                                cPhoneNumber: true,
                                cAddress: true,
                                degrees: true,
                                specialty: true,
                                hospitalName: true,
                                bmdcRegNo: true,
                            },
                        },
                    },
                },

                allopathic: {
                    select: {
                        id: true,
                        medicineId: true,
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                        medicine: {
                            select: {
                                genericName: true,
                            },
                        },
                    },
                },

                ayurvedic: {
                    select: {
                        id: true,
                        medicineId: true,
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                        medicine: {
                            select: {
                                genericNameAndStrength: true
                            },
                        },
                    },
                },

                homeo: {
                    select: {
                        id: true,
                        medicineId: true,
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                        medicine: {
                            select: {
                                genericNameAndStrength: true,
                            },
                        },
                    },
                },

                unani: {
                    select: {
                        id: true,
                        medicineId: true,
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                        medicine: {
                            select: {
                                genericNameAndStrength: true,
                            },
                        },
                    },
                },

                herbal: {
                    select: {
                        id: true,
                        medicineId: true,
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                        medicine: {
                            select: {
                                genericNameAndStrength: true,
                            },
                        },
                    },
                },

                tests: {
                    select: {
                        id: true,
                        testId: true,
                        test: {
                            select: {
                                nameEn: true,
                            },
                        },
                    },
                },

                rxUnmatchedMedicines: {
                    select: {
                        id: true,
                        medicineName: true,
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                    },
                },

                rxUnmatchedTests: {
                    select: {
                        id: true,
                        testName: true,
                    },
                },
            },
        });

    } catch (error: any) {

        if (error.code === "P2025") {
            throw new AppError(
                404,
                "Prescription not found in database!"
            );
        }

        // Other errors
        throw catchError(error);
    }
};


const findByAllPrescriptionAdminIntoDb = async (
    query: QueryParams
) => {
    try {
        const { startDate, endDate, ...otherQuery } = query as QueryParams & {
            startDate?: string;
            endDate?: string;
        };

        const queryBuilder = new QueryBuilder(otherQuery)
            .search(["pName", "phone"])
            .scope({})
            .build("createdAt", ["createdAt", "pName", "pAge"]);

        const where = queryBuilder.where as Prisma.PrescriptionWhereInput;

        // Date-wise filtering using createdAt
        if (startDate || endDate) {
            const createdAt: Prisma.DateTimeFilter = {};

            if (startDate) {
                const start = new Date(`${startDate}T00:00:00.000Z`);

                if (isNaN(start.getTime())) {
                    throw new AppError(400, "Invalid startDate format!");
                }

                createdAt.gte = start;
            }

            if (endDate) {
                const end = new Date(`${endDate}T00:00:00.000Z`);

                if (isNaN(end.getTime())) {
                    throw new AppError(400, "Invalid endDate format!");
                }

                // Include the entire end date
                end.setUTCDate(end.getUTCDate() + 1);

                createdAt.lt = end;
            }

            where.createdAt = createdAt;
        }

        const [data, total] = await Promise.all([
            prisma.prescription.findMany({
                where,
                orderBy:
                    queryBuilder.orderBy as Prisma.PrescriptionOrderByWithRelationInput,
                skip: queryBuilder.skip,
                take: queryBuilder.take,
                select: {
                    id: true,
                    pName: true,
                    pAge: true,
                    phone: true,
                    publicToken:true,
                    createdAt: true,
                    updatedAt: true,
                },
            }),

            prisma.prescription.count({ where }),
        ]);

        return {
            meta: meta(total, queryBuilder),
            data
        };

    } catch (error) {
        throw catchError(error);
    }
};

const findByPrescriptionGrowthIntoDb = async (query: { year?: string }) => {
    try {
        const parsedYear = query.year ? parseInt(query.year, 10) : new Date().getFullYear();
        const year = Number.isNaN(parsedYear) ? new Date().getFullYear() : parsedYear;

        const cacheKey = `user_growth_${year}`;



        const previousYear = year - 1;

        const currentStart = new Date(`${year}-01-01T00:00:00.000Z`);
        const currentEnd = new Date(`${year}-12-31T23:59:59.999Z`);

        const previousStart = new Date(`${previousYear}-01-01T00:00:00.000Z`);
        const previousEnd = new Date(`${previousYear}-12-31T23:59:59.999Z`);

        const [currentYearUsers, previousYearTotal] = await Promise.all([
            prisma.prescription.findMany({
                where: {
                    createdAt: {
                        gte: currentStart,
                        lte: currentEnd,
                    },
                },
                select: {
                    createdAt: true,
                },
            }),
            prisma.user.count({
                where: {
                    createdAt: {
                        gte: previousStart,
                        lte: previousEnd,
                    },
                },
            }),
        ]);

        const monthCounts = new Map<number, number>();
        for (const u of currentYearUsers) {
            const month = u.createdAt.getUTCMonth() + 1; // 1 - 12 (UTC, Mongo $month-এর সাথে মিল রেখে)
            monthCounts.set(month, (monthCounts.get(month) ?? 0) + 1);
        }

        const monthlyStats = Array.from({ length: 12 }, (_, idx) => {
            const month = idx + 1;
            return {
                year,
                month,
                count: monthCounts.get(month) ?? 0,
            };
        });

        const currentYearTotal = currentYearUsers.length;

        let yearlyGrowth = 0;
        if (previousYearTotal > 0) {
            yearlyGrowth =
                ((currentYearTotal - previousYearTotal) / previousYearTotal) * 100;
        } else if (currentYearTotal > 0) {
            yearlyGrowth = 100;
        }

        const result = {
            monthlyStats,
            yearlyGrowth: Number(yearlyGrowth.toFixed(2)),
            year,
        };


        return result;
    } catch (error) {
        throw catchError(
            error,
            "server error by the get user growth into db section"
        );
    }

}


const RxUnmatchedMedicineIntoDb = async (query: QueryParams = {}) => {
    try {
        const builder = new QueryBuilder(query)
            .search(["medicineName", "frequency", "duration", "mealTiming"])
            .filter(["medicineName", "frequency", "duration", "mealTiming"]);

        const built = builder.build("id", [
            "id",
            "medicineName",
            "duration",
            "frequency",
            "mealTiming",
        ]);

        const [data, total] = await Promise.all([
            prisma.rxUnmatchedMedicine.findMany({
                where: built.where,
                orderBy: built.orderBy,
                skip: built.skip,
                take: built.take,
                select: {
                    id: true,
                    duration: true,
                    frequency: true,
                    mealTiming: true,
                    medicineName: true,
                },
            }),
            prisma.rxUnmatchedMedicine.count({
                where: built.where,
            }),
        ]);

        return {
            data,
            meta: meta(total, built),
        };
    } catch (error) {
        throw catchError(
            error,
            "server error by the rx unmatched medicine into db section"
        );
    }
};

const deleteRxUnmatchedMedicineIntoDb = async (id: number) => {
    try {
        return await prisma.rxUnmatchedMedicine.delete({ where: { id } });
    } catch (error) {
        throw catchError(error, "Failed to delete unmatched medicine");
    }
};

const getRxUnmatchedTestsIntoDb = async (query: QueryParams = {}) => {
    try {
        const normalizedQuery: QueryParams = { ...query };
        if (
            normalizedQuery.prescriptionId !== undefined &&
            normalizedQuery.prescriptionId !== ""
        ) {
            const parsedPrescriptionId = Number(normalizedQuery.prescriptionId);
            if (Number.isInteger(parsedPrescriptionId) && parsedPrescriptionId > 0) {
                normalizedQuery.prescriptionId = parsedPrescriptionId;
            } else {
                delete normalizedQuery.prescriptionId;
            }
        }

        const builder = new QueryBuilder(normalizedQuery)
            .search(["testName"])
            .filter(["prescriptionId", "testName"]);

        const built = builder.build("id", ["id", "testName", "prescriptionId"]);

        const [data, total] = await Promise.all([
            prisma.rxUnmatchedTest.findMany({
                where: built.where,
                orderBy: built.orderBy,
                skip: built.skip,
                take: built.take,
                select: {
                    id: true,
                    testName: true,
                    prescriptionId: true,
                },
            }),
            prisma.rxUnmatchedTest.count({
                where: built.where,
            }),
        ]);

        return {
            data,
            meta: meta(total, built),
        };
    } catch (error) {
        throw catchError(
            error,
            "server error by the get rx unmatched tests into db section"
        );
    }
};

const deleteRxUnmatchedTestIntoDb = async (id: number | string) => {
    try {
        return await prisma.rxUnmatchedTest.delete({
            where: { id: Number(id) },
        });
    } catch (error) {
        throw catchError(error, "Failed to delete unmatched test");
    }
};

const findByQRCodePrescriptionIntoDb = async (


   publicTokenId : string 
) => {
    try {
        const uuidPattern =
            /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
        if (!uuidPattern.test(publicTokenId)) {
            throw new AppError(400, "Invalid public prescription token");
        }

        return await prisma.prescription.findFirstOrThrow({
            where: {
                publicToken: publicTokenId
            },
            select: {
                id: true,
                pName: true,
                pAge: true,
                phone: true,
                clinicalnotes: true,
                publicToken: true , 

                createdAt:true,
                updatedAt: true,

                user: {
                    select: {
                        name: true,
                        doctorInfo: {
                            select: {
                                cPhoneNumber: true,
                                cAddress: true,
                                degrees: true,
                                specialty: true,
                                hospitalName: true,
                                bmdcRegNo: true,
                            },
                        },
                    },
                },

                allopathic: {
                    select: {
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                        medicine: {
                            select: {
                                genericName: true,
                            },
                        },
                    },
                },

                ayurvedic: {
                    select: {
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                        medicine: {
                            select: {
                                genericNameAndStrength: true
                            },
                        },
                    },
                },

                homeo: {
                    select: {
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                        medicine: {
                            select: {
                                genericNameAndStrength: true,
                            },
                        },
                    },
                },

                unani: {
                    select: {
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                        medicine: {
                            select: {
                                genericNameAndStrength: true,
                            },
                        },
                    },
                },

                herbal: {
                    select: {
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                        medicine: {
                            select: {
                                genericNameAndStrength: true,
                            },
                        },
                    },
                },

                tests: {
                    select: {
                        test: {
                            select: {
                                nameEn: true,
                            },
                        },
                    },
                },

                rxUnmatchedMedicines: {
                    select: {
                        medicineName: true,
                        frequency: true,
                        mealTiming: true,
                        duration: true,
                    },
                },

                rxUnmatchedTests: {
                    select: {
                        testName: true,
                    },
                },
            },
        });

    } catch (error: any) {

        if (error.code === "P2025") {
            throw new AppError(
                404,
                "Prescription not found in database!"
            );
        }

        // Other errors
        throw catchError(error);
    }
};


const findByAllPatientInfoIntoDB = async (query: QueryParams) => {
    try {
        const { startDate, endDate, ...otherQuery } = query as QueryParams & {
            startDate?: string;
            endDate?: string;
            searchTerm?: string; 
        };

        const queryBuilder = new QueryBuilder(otherQuery)
            .search(["pName", "phone"])
            .scope({})
            .build("createdAt", ["createdAt", "pName", "pAge"]);

        const searchTerm = (otherQuery as Record<string, unknown>).searchTerm;
        const hasSearch = typeof searchTerm === "string" && searchTerm.trim().length > 0;

        if (!hasSearch) {
            return {
                meta: meta(0, queryBuilder),
                data: [],
            };
        }

        const where = queryBuilder.where as Prisma.PrescriptionWhereInput;

        if (startDate || endDate) {
            const createdAt: Prisma.DateTimeFilter = {};

            if (startDate) {
                const start = new Date(`${startDate}T00:00:00.000Z`);

                if (isNaN(start.getTime())) {
                    throw new AppError(400, "Invalid startDate format!");
                }

                createdAt.gte = start;
            }

            if (endDate) {
                const end = new Date(`${endDate}T00:00:00.000Z`);

                if (isNaN(end.getTime())) {
                    throw new AppError(400, "Invalid endDate format!");
                }

                // Include the entire end date
                end.setUTCDate(end.getUTCDate() + 1);

                createdAt.lt = end;
            }

            where.createdAt = createdAt;
        }

        const [data, total] = await Promise.all([
            prisma.prescription.findMany({
                where,
                orderBy:
                    queryBuilder.orderBy as Prisma.PrescriptionOrderByWithRelationInput,
                skip: queryBuilder.skip,
                take: queryBuilder.take,
                select: {
                    id: true,
                    pName: true,
                    pAge: true,
                    phone: true,
                    publicToken: true,
                    createdAt: true,
                    updatedAt: true,
                },
            }),

            prisma.prescription.count({ where }),
        ]);

        return {
            meta: meta(total, queryBuilder),
            data,
        };
    } catch (error) {
        throw catchError(error);
    }
};



const PrescriptionServices = {
    createNewPrescriptionIntoDb,
    updatePrescriptionIntoDb,
    deletePrescriptionIntoDb,
    findByAllPrescriptionIntoDb,
    findBySpecificPrescriptionIntoDb,
    findByAllPrescriptionAdminIntoDb,
    findByPrescriptionGrowthIntoDb,
    RxUnmatchedMedicineIntoDb,
    deleteRxUnmatchedMedicineIntoDb,
    getRxUnmatchedTestsIntoDb,
    deleteRxUnmatchedTestIntoDb,
    findByQRCodePrescriptionIntoDb,
    findByAllPatientInfoIntoDB

}
export default PrescriptionServices