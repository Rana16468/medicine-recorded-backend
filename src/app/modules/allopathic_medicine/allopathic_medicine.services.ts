import httpStatus from "http-status";
import { QueryBuilder, meta } from "../../builder/QueryBuilder";
import AppError from "../../errors/AppError";
import prisma from "../../shared/prisma";
import {
  allopathicMedicineFilterableFields,
  allopathicMedicineSortableFields,
  allopathicMedicineSearchableFields,
} from "./allopathic_medicine.constant";
import {
  TAllopathicMedicineUpdatePayload,
} from "./allopathic_medicine.interface";
import { AllopathicMedicine } from "@prisma/client";
import catchError from "../../errors/catchError";








const createAllopathicMedicinesIntoDb = async (payload: AllopathicMedicine[]) => {


  try {
    const result = await prisma.allopathicMedicine.createMany({
      data: payload,
      skipDuplicates: true,
    });
    if (result.count === 0) {
      throw new AppError(httpStatus.BAD_REQUEST, "No new allopathic medicines were created. All entries may already exist.");
    }
    return {
      status: true,
      message: "`Allopathic medicines created successfully ${result.count} entries added.`",
    };
  }
  catch (error) {
    throw catchError(error);
  }
}






const getAllopathicMedicinesFromDb = async (query: Record<string, unknown>) => {
  const queryBuilder = new QueryBuilder(query)
    .search([...allopathicMedicineSearchableFields])
    .filter([...allopathicMedicineFilterableFields])
    .scope({ isDeleted: false });

  const builtQuery = queryBuilder.build("id", [
    ...allopathicMedicineSortableFields,
  ]);
  const { where, orderBy, skip, take } = builtQuery;

  const [data, total] = await Promise.all([
    prisma.allopathicMedicine.findMany({
      where, orderBy, skip, take, select: {
        id: true,
        pharmaceutical: true,
        brandName: true,
        genericName: true,
        strength: true,
        dosageForm: true,
        retailPriceTk: true,

        createdAt: true,
        updatedAt: true,
      },
    }),
    prisma.allopathicMedicine.count({ where }),
  ]);

  return {
    data,
    meta: meta(total, builtQuery),
  };
};

const getAllopathicMedicineByIdFromDb = async (id: number) => {
  const result = await prisma.allopathicMedicine.findFirst({
    where: { id, isDeleted: false },
    select: {
      id: true,
      pharmaceutical: true,
      brandName: true,
      genericName: true,
      strength: true,
      dosageForm: true,
      retailPriceTk: true,

      createdAt: true,
      updatedAt: true,
    },
  });

  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Allopathic medicine not found");
  }

  return result;
};

const updateAllopathicMedicineInDb = async (
  id: number,
  payload: TAllopathicMedicineUpdatePayload,
) => {
  const result = await prisma.allopathicMedicine.updateMany({
    where: { id, isDeleted: false },
    data: payload,
  });

  if (result.count === 0) {
    throw new AppError(httpStatus.NOT_FOUND, "Allopathic medicine not found");
  }

  return getAllopathicMedicineByIdFromDb(id);
};

const softDeleteAllopathicMedicineFromDb = async (id: number) => {
  const result = await prisma.allopathicMedicine.updateMany({
    where: { id, isDeleted: false },
    data: { isDeleted: true },
  });

  if (result.count === 0) {
    throw new AppError(httpStatus.NOT_FOUND, "Allopathic medicine not found");
  }

  return { id, isDeleted: true };
};

const AllopathicMedicineService = {
  createAllopathicMedicinesIntoDb,
  getAllopathicMedicinesFromDb,
  getAllopathicMedicineByIdFromDb,
  updateAllopathicMedicineInDb,
  softDeleteAllopathicMedicineFromDb,
};

export default AllopathicMedicineService;
