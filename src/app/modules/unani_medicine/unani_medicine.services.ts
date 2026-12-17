import httpStatus from "http-status";
import { QueryBuilder, meta } from "../../builder/QueryBuilder";
import AppError from "../../errors/AppError";
import catchError from "../../errors/catchError";
import prisma from "../../shared/prisma";
import {
  unaniMedicineFilterableFields,
  unaniMedicineSearchableFields,
  unaniMedicineSortableFields,
} from "./unani_medicine.constant";
import {
  TUnaniMedicinePayload,
  TUnaniMedicineUpdatePayload,
} from "./unani_medicine.interface";

const createUnaniMedicinesIntoDb = async (payload: TUnaniMedicinePayload[]) => {
  try {
    const result = await prisma.unaniMedicine.createMany({
      data: payload,
      skipDuplicates: true,
    });

    if (result.count === 0) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "No new unani medicines were created. All entries may already exist.",
      );
    }

    return {
      status: true,
      message: `Unani medicines created successfully: ${result.count} entries added.`,
    };
  } catch (error) {
    throw catchError(error);
  }
};

const getUnaniMedicinesFromDb = async (query: Record<string, unknown>) => {
  const queryBuilder = new QueryBuilder(query)
    .search([...unaniMedicineSearchableFields])
    .filter([...unaniMedicineFilterableFields])
    .scope({ isDeleted: false });

  const builtQuery = queryBuilder.build("id", [...unaniMedicineSortableFields]);
  const { where, orderBy, skip, take } = builtQuery;

  const [data, total] = await Promise.all([
    prisma.unaniMedicine.findMany({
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
    prisma.unaniMedicine.count({ where }),
  ]);

  return {
    data,
    meta: meta(total, builtQuery),
  };
};

const getUnaniMedicineByIdFromDb = async (id: number) => {
  const result = await prisma.unaniMedicine.findFirst({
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
    throw new AppError(httpStatus.NOT_FOUND, "Unani medicine not found");
  }

  return result;
};

const updateUnaniMedicineInDb = async (
  id: number,
  payload: TUnaniMedicineUpdatePayload,
) => {
  const result = await prisma.unaniMedicine.updateMany({
    where: { id, isDeleted: false },
    data: payload,
  });

  if (result.count === 0) {
    throw new AppError(httpStatus.NOT_FOUND, "Unani medicine not found");
  }

  return getUnaniMedicineByIdFromDb(id);
};

const softDeleteUnaniMedicineFromDb = async (id: number) => {
  const result = await prisma.unaniMedicine.updateMany({
    where: { id, isDeleted: false },
    data: { isDeleted: true },
  });

  if (result.count === 0) {
    throw new AppError(httpStatus.NOT_FOUND, "Unani medicine not found");
  }

  return { id, isDeleted: true };
};

const UnaniMedicineService = {
  createUnaniMedicinesIntoDb,
  getUnaniMedicinesFromDb,
  getUnaniMedicineByIdFromDb,
  updateUnaniMedicineInDb,
  softDeleteUnaniMedicineFromDb,
};

export default UnaniMedicineService;
