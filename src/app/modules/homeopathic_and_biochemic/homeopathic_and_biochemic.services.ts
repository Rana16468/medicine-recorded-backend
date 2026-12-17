import httpStatus from "http-status";
import { QueryBuilder, meta } from "../../builder/QueryBuilder";
import AppError from "../../errors/AppError";
import catchError from "../../errors/catchError";
import prisma from "../../shared/prisma";
import {
  homeopathicAndBiochemicMedicineFilterableFields,
  homeopathicAndBiochemicMedicineSearchableFields,
  homeopathicAndBiochemicMedicineSortableFields,
} from "./homeopathic_and_biochemic.constant";
import {
  THomeopathicAndBiochemicMedicinePayload,
  THomeopathicAndBiochemicMedicineUpdatePayload,
} from "./homeopathic_and_biochemic.interface";

const createHomeopathicAndBiochemicMedicinesIntoDb = async (
  payload: THomeopathicAndBiochemicMedicinePayload[],
) => {
  try {
    const result = await prisma.homeopathicAndBiochemicMedicine.createMany({
      data: payload,
      skipDuplicates: true,
    });

    if (result.count === 0) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "No new homeopathic and biochemic medicines were created. All entries may already exist.",
      );
    }

    return {
      status: true,
      message: `Homeopathic and biochemic medicines created successfully: ${result.count} entries added.`,
    };
  } catch (error) {
    throw catchError(error);
  }
};

const getHomeopathicAndBiochemicMedicinesFromDb = async (
  query: Record<string, unknown>,
) => {
  const queryBuilder = new QueryBuilder(query)
    .search([...homeopathicAndBiochemicMedicineSearchableFields])
    .filter([...homeopathicAndBiochemicMedicineFilterableFields])
    .scope({ isDeleted: false });

  const builtQuery = queryBuilder.build("id", [
    ...homeopathicAndBiochemicMedicineSortableFields,
  ]);
  const { where, orderBy, skip, take } = builtQuery;

  const [data, total] = await Promise.all([
    prisma.homeopathicAndBiochemicMedicine.findMany({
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
    prisma.homeopathicAndBiochemicMedicine.count({ where }),
  ]);

  return {
    data,
    meta: meta(total, builtQuery),
  };
};

const getHomeopathicAndBiochemicMedicineByIdFromDb = async (id: number) => {
  const result = await prisma.homeopathicAndBiochemicMedicine.findFirst({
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
    throw new AppError(
      httpStatus.NOT_FOUND,
      "Homeopathic and biochemic medicine not found",
    );
  }

  return result;
};

const updateHomeopathicAndBiochemicMedicineInDb = async (
  id: number,
  payload: THomeopathicAndBiochemicMedicineUpdatePayload,
) => {
  const result = await prisma.homeopathicAndBiochemicMedicine.updateMany({
    where: { id, isDeleted: false },
    data: payload,
  });

  if (result.count === 0) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "Homeopathic and biochemic medicine not found",
    );
  }

  return getHomeopathicAndBiochemicMedicineByIdFromDb(id);
};

const softDeleteHomeopathicAndBiochemicMedicineFromDb = async (id: number) => {
  const result = await prisma.homeopathicAndBiochemicMedicine.updateMany({
    where: { id, isDeleted: false },
    data: { isDeleted: true },
  });

  if (result.count === 0) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "Homeopathic and biochemic medicine not found",
    );
  }

  return { id, isDeleted: true };
};

const HomeopathicAndBiochemicMedicineService = {
  createHomeopathicAndBiochemicMedicinesIntoDb,
  getHomeopathicAndBiochemicMedicinesFromDb,
  getHomeopathicAndBiochemicMedicineByIdFromDb,
  updateHomeopathicAndBiochemicMedicineInDb,
  softDeleteHomeopathicAndBiochemicMedicineFromDb,
};

export default HomeopathicAndBiochemicMedicineService;
