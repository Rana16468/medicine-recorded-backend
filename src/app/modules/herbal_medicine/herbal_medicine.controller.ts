import { RequestHandler } from "express";
import httpStatus from "http-status";
import catchAsync from "../../utils/asyncCatch";
import sendResponse from "../../utils/sendResponse";
import HerbalMedicineService from "./herbal_medicine.services";

const createHerbalMedicines: RequestHandler = catchAsync(async (req, res) => {
  const result = await HerbalMedicineService.createHerbalMedicinesIntoDb(
    req.body,
  );

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Herbal medicines created successfully",
    data: result,
  });
});

const getHerbalMedicines: RequestHandler = catchAsync(async (req, res) => {
  const result = await HerbalMedicineService.getHerbalMedicinesFromDb(
    req.query as Record<string, unknown>,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Herbal medicines retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getHerbalMedicineById: RequestHandler = catchAsync(async (req, res) => {
  const id = Number(req.params.id);
  const result = await HerbalMedicineService.getHerbalMedicineByIdFromDb(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Herbal medicine retrieved successfully",
    data: result,
  });
});

const updateHerbalMedicine: RequestHandler = catchAsync(async (req, res) => {
  const id = Number(req.params.id);
  const result = await HerbalMedicineService.updateHerbalMedicineInDb(
    id,
    req.body,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Herbal medicine updated successfully",
    data: result,
  });
});

const deleteHerbalMedicine: RequestHandler = catchAsync(async (req, res) => {
  const id = Number(req.params.id);
  const result = await HerbalMedicineService.softDeleteHerbalMedicineFromDb(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Herbal medicine deleted successfully",
    data: result,
  });
});

const HerbalMedicineController = {
  createHerbalMedicines,
  getHerbalMedicines,
  getHerbalMedicineById,
  updateHerbalMedicine,
  deleteHerbalMedicine,
};

export default HerbalMedicineController;
