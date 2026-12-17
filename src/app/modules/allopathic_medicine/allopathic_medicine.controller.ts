import { RequestHandler } from "express";
import httpStatus from "http-status";
import catchAsync from "../../utils/asyncCatch";
import sendResponse from "../../utils/sendResponse";
import AllopathicMedicineService from "./allopathic_medicine.services";

const createAllopathicMedicines: RequestHandler = catchAsync(
  async (req, res) => {
    const result =
      await AllopathicMedicineService.createAllopathicMedicinesIntoDb(req.body);

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Allopathic medicines created successfully",
      data: result,
    });
  },
);

const getAllopathicMedicines: RequestHandler = catchAsync(async (req, res) => {
  const result = await AllopathicMedicineService.getAllopathicMedicinesFromDb(
    req.query as Record<string, unknown>,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Allopathic medicines retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getAllopathicMedicineById: RequestHandler = catchAsync(
  async (req, res) => {
    const id = Number(req.params.id);
    const result =
      await AllopathicMedicineService.getAllopathicMedicineByIdFromDb(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Allopathic medicine retrieved successfully",
      data: result,
    });
  },
);

const updateAllopathicMedicine: RequestHandler = catchAsync(
  async (req, res) => {
    const id = Number(req.params.id);
    const result = await AllopathicMedicineService.updateAllopathicMedicineInDb(
      id,
      req.body,
    );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Allopathic medicine updated successfully",
      data: result,
    });
  },
);

const deleteAllopathicMedicine: RequestHandler = catchAsync(
  async (req, res) => {
    const id = Number(req.params.id);
    const result =
      await AllopathicMedicineService.softDeleteAllopathicMedicineFromDb(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Allopathic medicine deleted successfully",
      data: result,
    });
  },
);

const AllopathicMedicineController = {
  createAllopathicMedicines,
  getAllopathicMedicines,
  getAllopathicMedicineById,
  updateAllopathicMedicine,
  deleteAllopathicMedicine,
};

export default AllopathicMedicineController;
