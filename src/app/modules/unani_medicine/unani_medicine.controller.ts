import { RequestHandler } from "express";
import httpStatus from "http-status";
import catchAsync from "../../utils/asyncCatch";
import sendResponse from "../../utils/sendResponse";
import UnaniMedicineService from "./unani_medicine.services";

const createUnaniMedicines: RequestHandler = catchAsync(async (req, res) => {
  const result = await UnaniMedicineService.createUnaniMedicinesIntoDb(
    req.body,
  );

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Unani medicines created successfully",
    data: result,
  });
});

const getUnaniMedicines: RequestHandler = catchAsync(async (req, res) => {
  const result = await UnaniMedicineService.getUnaniMedicinesFromDb(
    req.query as Record<string, unknown>,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Unani medicines retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getUnaniMedicineById: RequestHandler = catchAsync(async (req, res) => {
  const id = Number(req.params.id);
  const result = await UnaniMedicineService.getUnaniMedicineByIdFromDb(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Unani medicine retrieved successfully",
    data: result,
  });
});

const updateUnaniMedicine: RequestHandler = catchAsync(async (req, res) => {
  const id = Number(req.params.id);
  const result = await UnaniMedicineService.updateUnaniMedicineInDb(
    id,
    req.body,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Unani medicine updated successfully",
    data: result,
  });
});

const deleteUnaniMedicine: RequestHandler = catchAsync(async (req, res) => {
  const id = Number(req.params.id);
  const result = await UnaniMedicineService.softDeleteUnaniMedicineFromDb(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Unani medicine deleted successfully",
    data: result,
  });
});

const UnaniMedicineController = {
  createUnaniMedicines,
  getUnaniMedicines,
  getUnaniMedicineById,
  updateUnaniMedicine,
  deleteUnaniMedicine,
};

export default UnaniMedicineController;
