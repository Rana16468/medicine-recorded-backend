import { RequestHandler } from "express";
import httpStatus from "http-status";
import catchAsync from "../../utils/asyncCatch";
import sendResponse from "../../utils/sendResponse";
import HomeopathicAndBiochemicMedicineService from "./homeopathic_and_biochemic.services";

const createHomeopathicAndBiochemicMedicines: RequestHandler = catchAsync(
  async (req, res) => {
    const result =
      await HomeopathicAndBiochemicMedicineService.createHomeopathicAndBiochemicMedicinesIntoDb(
        req.body,
      );

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Homeopathic and biochemic medicines created successfully",
      data: result,
    });
  },
);

const getHomeopathicAndBiochemicMedicines: RequestHandler = catchAsync(
  async (req, res) => {
    const result =
      await HomeopathicAndBiochemicMedicineService.getHomeopathicAndBiochemicMedicinesFromDb(
        req.query as Record<string, unknown>,
      );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Homeopathic and biochemic medicines retrieved successfully",
      meta: result.meta,
      data: result.data,
    });
  },
);

const getHomeopathicAndBiochemicMedicineById: RequestHandler = catchAsync(
  async (req, res) => {
    const id = Number(req.params.id);
    const result =
      await HomeopathicAndBiochemicMedicineService.getHomeopathicAndBiochemicMedicineByIdFromDb(
        id,
      );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Homeopathic and biochemic medicine retrieved successfully",
      data: result,
    });
  },
);

const updateHomeopathicAndBiochemicMedicine: RequestHandler = catchAsync(
  async (req, res) => {
    const id = Number(req.params.id);
    const result =
      await HomeopathicAndBiochemicMedicineService.updateHomeopathicAndBiochemicMedicineInDb(
        id,
        req.body,
      );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Homeopathic and biochemic medicine updated successfully",
      data: result,
    });
  },
);

const deleteHomeopathicAndBiochemicMedicine: RequestHandler = catchAsync(
  async (req, res) => {
    const id = Number(req.params.id);
    const result =
      await HomeopathicAndBiochemicMedicineService.softDeleteHomeopathicAndBiochemicMedicineFromDb(
        id,
      );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Homeopathic and biochemic medicine deleted successfully",
      data: result,
    });
  },
);

const HomeopathicAndBiochemicMedicineController = {
  createHomeopathicAndBiochemicMedicines,
  getHomeopathicAndBiochemicMedicines,
  getHomeopathicAndBiochemicMedicineById,
  updateHomeopathicAndBiochemicMedicine,
  deleteHomeopathicAndBiochemicMedicine,
};

export default HomeopathicAndBiochemicMedicineController;
