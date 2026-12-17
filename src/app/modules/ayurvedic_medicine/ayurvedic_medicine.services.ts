import httpStatus from "http-status";
import { QueryBuilder, meta } from "../../builder/QueryBuilder";
import AppError from "../../errors/AppError";
import catchError from "../../errors/catchError";
import prisma from "../../shared/prisma";
import {
  ayurvedicMedicineFilterableFields,
  ayurvedicMedicineSearchableFields,
  ayurvedicMedicineSortableFields,
} from "./ayurvedic_medicine.constant";
import {
  TAyurvedicMedicinePayload,
  TAyurvedicMedicineUpdatePayload,
} from "./ayurvedic_medicine.interface";

const createAyurvedicMedicinesIntoDb = async (
  payload: TAyurvedicMedicinePayload[],
) => {
  try {
    const result = await prisma.ayurvedicMedicine.createMany({
      data: payload,
      skipDuplicates: true,
    });

    if (result.count === 0) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "No new ayurvedic medicines were created. All entries may already exist.",
      );
    }

    return {
      status: true,
      message: `Ayurvedic medicines created successfully: ${result.count} entries added.`,
    };
  } catch (error) {
    throw catchError(error);
  }
};

const getAyurvedicMedicinesFromDb = async (query: Record<string, unknown>) => {
  const queryBuilder = new QueryBuilder(query)
    .search([...ayurvedicMedicineSearchableFields])
    .filter([...ayurvedicMedicineFilterableFields])
    .scope({ isDeleted: false });

  const builtQuery = queryBuilder.build("id", [
    ...ayurvedicMedicineSortableFields,
  ]);
  const { where, orderBy, skip, take } = builtQuery;

  const [data, total] = await Promise.all([
    prisma.ayurvedicMedicine.findMany({
      where,
      orderBy,
      skip,
      take,
      select: {
        id: true,
        pharmaceutical: true,
        brandName: true,
        genericNameAndStrength: true,
        dosageForm: true,
        createdAt: true,
        updatedAt: true,
      },
    }),
    prisma.ayurvedicMedicine.count({ where }),
  ]);

  return {
    data,
    meta: meta(total, builtQuery),
  };
};

const getAyurvedicMedicineByIdFromDb = async (id: number) => {
  const result = await prisma.ayurvedicMedicine.findFirst({
    where: { id, isDeleted: false },
    select: {
      id: true,
      pharmaceutical: true,
      brandName: true,
      genericNameAndStrength: true,
      dosageForm: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Ayurvedic medicine not found");
  }

  return result;
};

const updateAyurvedicMedicineInDb = async (
  id: number,
  payload: TAyurvedicMedicineUpdatePayload,
) => {
  const result = await prisma.ayurvedicMedicine.updateMany({
    where: { id, isDeleted: false },
    data: payload,
  });

  if (result.count === 0) {
    throw new AppError(httpStatus.NOT_FOUND, "Ayurvedic medicine not found");
  }

  return getAyurvedicMedicineByIdFromDb(id);
};

const softDeleteAyurvedicMedicineFromDb = async (id: number) => {
  const result = await prisma.ayurvedicMedicine.updateMany({
    where: { id, isDeleted: false },
    data: { isDeleted: true },
  });

  if (result.count === 0) {
    throw new AppError(httpStatus.NOT_FOUND, "Ayurvedic medicine not found");
  }

  return { id, isDeleted: true };
};

const AyurvedicMedicineService = {
  createAyurvedicMedicinesIntoDb,
  getAyurvedicMedicinesFromDb,
  getAyurvedicMedicineByIdFromDb,
  updateAyurvedicMedicineInDb,
  softDeleteAyurvedicMedicineFromDb,
};

export default AyurvedicMedicineService;
