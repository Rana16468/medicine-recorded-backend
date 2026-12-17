import httpStatus from "http-status";
import { QueryBuilder, meta } from "../../builder/QueryBuilder";
import AppError from "../../errors/AppError";
import catchError from "../../errors/catchError";
import prisma from "../../shared/prisma";
import {
  herbalMedicineFilterableFields,
  herbalMedicineSearchableFields,
  herbalMedicineSortableFields,
} from "./herbal_medicine.constant";
import {
  THerbalMedicinePayload,
  THerbalMedicineUpdatePayload,
} from "./herbal_medicine.interface";

const createHerbalMedicinesIntoDb = async (
  payload: THerbalMedicinePayload[],
) => {
  try {
    const result = await prisma.herbalMedicine.createMany({
      data: payload,
      skipDuplicates: true,
    });

    if (result.count === 0) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "No new herbal medicines were created. All entries may already exist.",
      );
    }

    return {
      status: true,
      message: `Herbal medicines created successfully: ${result.count} entries added.`,
    };
  } catch (error) {
    throw catchError(error);
  }
};

const getHerbalMedicinesFromDb = async (query: Record<string, unknown>) => {
  const queryBuilder = new QueryBuilder(query)
    .search([...herbalMedicineSearchableFields])
    .filter([...herbalMedicineFilterableFields])
    .scope({ isDeleted: false });

  const builtQuery = queryBuilder.build("id", [
    ...herbalMedicineSortableFields,
  ]);
  const { where, orderBy, skip, take } = builtQuery;

  const [data, total] = await Promise.all([
    prisma.herbalMedicine.findMany({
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
    prisma.herbalMedicine.count({ where }),
  ]);

  return {
    data,
    meta: meta(total, builtQuery),
  };
};

const getHerbalMedicineByIdFromDb = async (id: number) => {
  const result = await prisma.herbalMedicine.findFirst({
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
    throw new AppError(httpStatus.NOT_FOUND, "Herbal medicine not found");
  }

  return result;
};

const updateHerbalMedicineInDb = async (
  id: number,
  payload: THerbalMedicineUpdatePayload,
) => {
  const result = await prisma.herbalMedicine.updateMany({
    where: { id, isDeleted: false },
    data: payload,
  });

  if (result.count === 0) {
    throw new AppError(httpStatus.NOT_FOUND, "Herbal medicine not found");
  }

  return getHerbalMedicineByIdFromDb(id);
};

const softDeleteHerbalMedicineFromDb = async (id: number) => {
  const result = await prisma.herbalMedicine.updateMany({
    where: { id, isDeleted: false },
    data: { isDeleted: true },
  });

  if (result.count === 0) {
    throw new AppError(httpStatus.NOT_FOUND, "Herbal medicine not found");
  }

  return { id, isDeleted: true };
};

const HerbalMedicineService = {
  createHerbalMedicinesIntoDb,
  getHerbalMedicinesFromDb,
  getHerbalMedicineByIdFromDb,
  updateHerbalMedicineInDb,
  softDeleteHerbalMedicineFromDb,
};

export default HerbalMedicineService;
