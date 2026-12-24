import { Prisma } from "@prisma/client";
import httpStatus from "http-status";
import { QueryBuilder, meta } from "../../builder/QueryBuilder";
import AppError from "../../errors/AppError";
import catchError from "../../errors/catchError";
import prisma from "../../shared/prisma";
import {
    diagnosticTestFilterableFields,
    diagnosticTestSortableFields,
    diagnosticTestSearchableFields,
} from "./diagnostic_test.constant";
import {
    TDiagnosticTestCreateData,
    TDiagnosticTestCreatePayload,
    TDiagnosticTestUpdateData,
    TDiagnosticTestUpdatePayload,
} from "./diagnostic_test.interface";

const mapCreatePayload = (
    payload: TDiagnosticTestCreatePayload,
    categoryId: number,
): TDiagnosticTestCreateData => {
    const data: TDiagnosticTestCreateData = {
        nameEn: payload.name_en,
        nameBn: payload.name_bn,
        categoryId,
        sampleOrModality: payload.sample_or_modality,
        fastingRequired: payload.fasting_required ?? false,
        descriptionEn: payload.description_en,
        descriptionBn: payload.description_bn,
        commonlyDoneInBangladesh:
            payload.commonly_done_in_bangladesh ?? true,
    };

    if (payload.govt_hospital_price_bdt !== undefined) {
        data.govtHospitalPriceBdt = payload.govt_hospital_price_bdt;
    }
    if (payload.dghs_fixed_price_private_bdt !== undefined) {
        data.dghsFixedPricePrivateBdt =
            payload.dghs_fixed_price_private_bdt;
    }
    if (payload.dghs_price_range_private_bdt !== undefined) {
        const range = payload.dghs_price_range_private_bdt;
        data.dghsPriceMinBdt = range ? range[0] : null;
        data.dghsPriceMaxBdt = range ? range[1] : null;
    }
    if (payload.approx_private_price_bdt !== undefined) {
        data.approxPrivatePriceBdt = payload.approx_private_price_bdt;
    }
    if (payload.price_basis !== undefined) {
        data.priceBasis = payload.price_basis;
    }
    if (payload.price_note !== undefined) {
        data.priceNote = payload.price_note;
    }

    return data;
};

const mapUpdatePayload = (
    payload: TDiagnosticTestUpdatePayload,
): TDiagnosticTestUpdateData => {
    const data: TDiagnosticTestUpdateData = {};

    if (payload.name_en !== undefined) data.nameEn = payload.name_en;
    if (payload.name_bn !== undefined) data.nameBn = payload.name_bn;
    if (payload.sample_or_modality !== undefined) {
        data.sampleOrModality = payload.sample_or_modality;
    }
    if (payload.fasting_required !== undefined) {
        data.fastingRequired = payload.fasting_required;
    }
    if (payload.description_en !== undefined) {
        data.descriptionEn = payload.description_en;
    }
    if (payload.description_bn !== undefined) {
        data.descriptionBn = payload.description_bn;
    }
    if (payload.commonly_done_in_bangladesh !== undefined) {
        data.commonlyDoneInBangladesh =
            payload.commonly_done_in_bangladesh;
    }
    if (payload.govt_hospital_price_bdt !== undefined) {
        data.govtHospitalPriceBdt = payload.govt_hospital_price_bdt;
    }
    if (payload.dghs_fixed_price_private_bdt !== undefined) {
        data.dghsFixedPricePrivateBdt =
            payload.dghs_fixed_price_private_bdt;
    }
    if (payload.dghs_price_range_private_bdt !== undefined) {
        const range = payload.dghs_price_range_private_bdt;
        data.dghsPriceMinBdt = range ? range[0] : null;
        data.dghsPriceMaxBdt = range ? range[1] : null;
    }
    if (payload.approx_private_price_bdt !== undefined) {
        data.approxPrivatePriceBdt = payload.approx_private_price_bdt;
    }
    if (payload.price_basis !== undefined) {
        data.priceBasis = payload.price_basis;
    }
    if (payload.price_note !== undefined) {
        data.priceNote = payload.price_note;
    }

    return data;
};

const upsertCategory = async (
    tx: Prisma.TransactionClient,
    categoryName: string,
) => {
    const category = await tx.category.upsert({
        where: { name: categoryName },
        create: { name: categoryName },
        update: { isDeleted: false },
        select: { id: true },
    });

    return category.id;
};

const CHUNK_SIZE = 20;

const normalizeCategoryName = (name: string) => name.trim();

const chunkArray = <T>(items: T[], size: number): T[][] => {
    const chunks: T[][] = [];
    for (let i = 0; i < items.length; i += size) {
        chunks.push(items.slice(i, i + size));
    }
    return chunks;
};

const createDiagnosticTestsIntoDb = async (
    payload: TDiagnosticTestCreatePayload | TDiagnosticTestCreatePayload[],
) => {
    const payloads = Array.isArray(payload) ? payload : [payload];

    if (payloads.length === 0) {
        throw new AppError(
            httpStatus.BAD_REQUEST,
            "At least one diagnostic test is required",
        );
    }

    try {
        // Resolve categories in batches and restore soft-deleted categories.
        const uniqueCategories = Array.from(
            new Set(
                payloads
                    .map((item) => normalizeCategoryName(item.category || ""))
                    .filter(Boolean),
            ),
        );

        const categoryMap = new Map<string, number>();
        let categoriesSynced = 0;

        for (const categoryChunk of chunkArray(uniqueCategories, CHUNK_SIZE)) {
            const categories = await prisma.$transaction(
                categoryChunk.map((name) =>
                    prisma.category.upsert({
                        where: { name },
                        create: { name },
                        update: { isDeleted: false },
                        select: { id: true, name: true },
                    }),
                ),
            );

            categoriesSynced += categories.length;
            for (const category of categories) {
                categoryMap.set(category.name, category.id);
            }
        }

        // 2. Map payloads to Prisma input & upsert in safe chunks
        let insertedOrUpdatedCount = 0;
        const processedNames: string[] = [];

        for (const itemChunk of chunkArray(payloads, CHUNK_SIZE)) {
            const results = await prisma.$transaction(
                itemChunk.map((item) => {
                    const categoryName = normalizeCategoryName(item.category);
                    const categoryId = categoryMap.get(categoryName);

                    if (!categoryId) {
                        throw new AppError(
                            httpStatus.BAD_REQUEST,
                            `Category could not be resolved for "${item.name_en}"`,
                        );
                    }

                    const data = mapCreatePayload(item, categoryId);
                    data.isDeleted = false;
                    const { nameEn, ...updateData } = data;

                    return prisma.diagnosticTest.upsert({
                        where: { nameEn },
                        create: data,
                        update: updateData,
                        select: { id: true, nameEn: true },
                    });
                }),
            );

            insertedOrUpdatedCount += results.length;
            processedNames.push(...results.map((r) => r.nameEn));
        }

        return {
            totalReceived: payloads.length,
            processedCount: insertedOrUpdatedCount,
            categoriesSynced
        };
    } catch (error) {
        throw catchError(error);
    }
};

const getDiagnosticTestsFromDb = async (
    query: Record<string, unknown>,
) => {
    const queryBuilder = new QueryBuilder(query)
        .search([...diagnosticTestSearchableFields])
        .filter([...diagnosticTestFilterableFields])
        .scope({ isDeleted: false });

    const builtQuery = queryBuilder.build("id", [
        ...diagnosticTestSortableFields,
    ]);
    const { where, orderBy, skip, take } = builtQuery;

    if (typeof where.categoryId === "string") {
        const categoryId = Number(where.categoryId);
        if (Number.isInteger(categoryId) && categoryId > 0) {
            where.categoryId = categoryId;
        } else {
            delete where.categoryId;
        }
    }

    const [data, total] = await Promise.all([
        prisma.diagnosticTest.findMany({
            where,
            orderBy,
            skip,
            take,
            select: {
                id: true,
                nameEn: true,
                nameBn: true,
                category: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                sampleOrModality: true,
                fastingRequired: true,
                descriptionEn: true,
                descriptionBn: true,

                approxPrivatePriceBdt: true,
                priceBasis: true
            },
        }),
        prisma.diagnosticTest.count({ where }),
    ]);

    return {
        data,
        meta: meta(total, builtQuery),
    };
};

const getDiagnosticTestByIdFromDb = async (id: number) => {
    const result = await prisma.diagnosticTest.findFirst({
        where: { id, isDeleted: false },
        select: {
            id: true,
            nameEn: true,
            nameBn: true,
            categoryId: true,
            category: {
                select: {
                    id: true,
                    name: true,
                },
            },
            sampleOrModality: true,
            fastingRequired: true,
            descriptionEn: true,
            descriptionBn: true,
            commonlyDoneInBangladesh: true,
            govtHospitalPriceBdt: true,
            dghsFixedPricePrivateBdt: true,
            dghsPriceMinBdt: true,
            dghsPriceMaxBdt: true,
            approxPrivatePriceBdt: true,
            priceBasis: true,
            priceNote: true,
            createdAt: true,
            updatedAt: true,
        },
    });

    if (!result) {
        throw new AppError(httpStatus.NOT_FOUND, "Diagnostic test not found");
    }

    return result;
};

const updateDiagnosticTestInDb = async (
    id: number,
    payload: TDiagnosticTestUpdatePayload,
) => {
    const data = mapUpdatePayload(payload);

    if (
        Object.keys(data).length === 0 &&
        payload.category === undefined
    ) {
        throw new AppError(
            httpStatus.BAD_REQUEST,
            "At least one field is required",
        );
    }

    await prisma.$transaction(async (tx) => {
        if (payload.category !== undefined) {
            data.categoryId = await upsertCategory(
                tx,
                payload.category.trim(),
            );
        }

        const result = await tx.diagnosticTest.updateMany({
            where: { id, isDeleted: false },
            data,
        });

        if (result.count === 0) {
            throw new AppError(
                httpStatus.NOT_FOUND,
                "Diagnostic test not found",
            );
        }
    });

    return {
        status: true,
        message: "Diagnostic test updated successfully"
    }
};

const deleteDiagnosticTestFromDb = async (id: number) => {
    const result = await prisma.diagnosticTest.updateMany({
        where: { id, isDeleted: false },
        data: { isDeleted: true },
    });

    if (result.count === 0) {
        throw new AppError(httpStatus.NOT_FOUND, "Diagnostic test not found");
    }

    return { id, isDeleted: true };
};

const DiagnosticTestService = {
    createDiagnosticTestsIntoDb,
    getDiagnosticTestsFromDb,
    getDiagnosticTestByIdFromDb,
    updateDiagnosticTestInDb,
    deleteDiagnosticTestFromDb,
};

export default DiagnosticTestService;