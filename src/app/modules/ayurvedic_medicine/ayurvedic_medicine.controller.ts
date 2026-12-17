import { RequestHandler } from "express";
import httpStatus from "http-status";
import catchAsync from "../../utils/asyncCatch";
import sendResponse from "../../utils/sendResponse";
import AyurvedicMedicineService from "./ayurvedic_medicine.services";

const createAyurvedicMedicines: RequestHandler = catchAsync(
  async (req, res) => {
    const result =
      await AyurvedicMedicineService.createAyurvedicMedicinesIntoDb(req.body);

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Ayurvedic medicines created successfully",
      data: result,
    });
  },
);

const getAyurvedicMedicines: RequestHandler = catchAsync(async (req, res) => {
  const result = await AyurvedicMedicineService.getAyurvedicMedicinesFromDb(
    req.query as Record<string, unknown>,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Ayurvedic medicines retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getAyurvedicMedicineById: RequestHandler = catchAsync(
  async (req, res) => {
    const id = Number(req.params.id);
    const result =
      await AyurvedicMedicineService.getAyurvedicMedicineByIdFromDb(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Ayurvedic medicine retrieved successfully",
      data: result,
    });
  },
);

const updateAyurvedicMedicine: RequestHandler = catchAsync(async (req, res) => {
  const id = Number(req.params.id);
  const result = await AyurvedicMedicineService.updateAyurvedicMedicineInDb(
    id,
    req.body,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Ayurvedic medicine updated successfully",
    data: result,
  });
});

const deleteAyurvedicMedicine: RequestHandler = catchAsync(async (req, res) => {
  const id = Number(req.params.id);
  const result =
    await AyurvedicMedicineService.softDeleteAyurvedicMedicineFromDb(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Ayurvedic medicine deleted successfully",
    data: result,
  });
});

const AyurvedicMedicineController = {
  createAyurvedicMedicines,
  getAyurvedicMedicines,
  getAyurvedicMedicineById,
  updateAyurvedicMedicine,
  deleteAyurvedicMedicine,
};

export default AyurvedicMedicineController;
