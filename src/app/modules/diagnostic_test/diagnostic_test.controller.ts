import { RequestHandler } from "express";
import httpStatus from "http-status";
import catchAsync from "../../utils/asyncCatch";
import sendResponse from "../../utils/sendResponse";
import DiagnosticTestService from "./diagnostic_test.services";

const createDiagnosticTests: RequestHandler = catchAsync(
  async (req, res) => {
    const result =
      await DiagnosticTestService.createDiagnosticTestsIntoDb(req.body);

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Diagnostic tests processed successfully",
      data: result,
    });
  },
);

const getDiagnosticTests: RequestHandler = catchAsync(async (req, res) => {
  const result = await DiagnosticTestService.getDiagnosticTestsFromDb(
    req.query as Record<string, unknown>,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Diagnostic tests retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getDiagnosticTestById: RequestHandler = catchAsync(
  async (req, res) => {
    const id = Number(req.params.id);
    const result =
      await DiagnosticTestService.getDiagnosticTestByIdFromDb(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Diagnostic test retrieved successfully",
      data: result,
    });
  },
);

const updateDiagnosticTest: RequestHandler = catchAsync(
  async (req, res) => {
    const id = Number(req.params.id);
    const result = await DiagnosticTestService.updateDiagnosticTestInDb(
      id,
      req.body,
    );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Diagnostic test updated successfully",
      data: result,
    });
  },
);

const deleteDiagnosticTest: RequestHandler = catchAsync(
  async (req, res) => {
    const id = Number(req.params.id);
    const result =
      await DiagnosticTestService.deleteDiagnosticTestFromDb(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Diagnostic test deleted successfully",
      data: result,
    });
  },
);

const DiagnosticTestController = {
  createDiagnosticTests,
  getDiagnosticTests,
  getDiagnosticTestById,
  updateDiagnosticTest,
  deleteDiagnosticTest,
};

export default DiagnosticTestController;