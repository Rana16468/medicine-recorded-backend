import { RequestHandler } from "express";
import catchAsync from "../../utils/asyncCatch";
import PrescriptionServices from "./prescription.services";
import sendResponse from "../../utils/sendResponse";
import status from "http-status";
import AppError from "../../errors/AppError";



const createNewPrescription: RequestHandler = catchAsync(async (req, res) => {

    const result = await PrescriptionServices.createNewPrescriptionIntoDb(req.body, req.user.id);
    sendResponse(res, {
        statusCode: status.CREATED,
        success: true,
        message: "Recorded successfully",
        data: result,
    });
});

const updatePrescription: RequestHandler = catchAsync(async (req, res) => {
    const prescriptionId = Number(req.params.id);

    if (!Number.isInteger(prescriptionId) || prescriptionId <= 0) {
        throw new AppError(status.BAD_REQUEST, "Invalid prescription id");
    }

    const result = await PrescriptionServices.updatePrescriptionIntoDb(
        prescriptionId,
        req.body,
        req.user.id
    );

    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "Prescription updated successfully",
        data: result,
    });
});


const findByAllPrescription: RequestHandler = catchAsync(async (req, res) => {

    const result = await PrescriptionServices.findByAllPrescriptionIntoDb(req.query, req.user.id)
    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "Find All Prescription User successfully",
        data: result,
    });

});


const deletePrescription: RequestHandler = catchAsync(async (req, res) => {

    const result = await PrescriptionServices.deletePrescriptionIntoDb(Number(req.params.prescriptionId) as number, req.user.id);
    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "Recorded successfully",
        data: result,
    });
});


const findBySpecificPrescription: RequestHandler = catchAsync(async (req, res) => {

    const result = await PrescriptionServices.findBySpecificPrescriptionIntoDb(Number(req.params.prescriptionId));
    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "find my prescription",
        data: result,
    });
});

const findByAllPrescriptionAdmin: RequestHandler = catchAsync(async (req, res) => {

    const result = await PrescriptionServices.findByAllPrescriptionAdminIntoDb(req.query)
    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "find my prescription",
        data: result,
    });
});

const findByPrescriptionGrowth: RequestHandler = catchAsync(async (req, res) => {

    const result = await PrescriptionServices.findByPrescriptionGrowthIntoDb(req.query)
    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "OK",
        data: result,
    });
});

const RxUnmatchedMedicine: RequestHandler = catchAsync(async (req, res) => {

    const result = await PrescriptionServices.RxUnmatchedMedicineIntoDb(req.query)
    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "OK",
        data: result,
    });
});

const deleteRxUnmatchedMedicine: RequestHandler = catchAsync(async (req, res) => {

    const result = await PrescriptionServices.deleteRxUnmatchedMedicineIntoDb(Number(req.params.id))
    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "OK",
        data: result,
    });
});

const getRxUnmatchedTests: RequestHandler = catchAsync(async (req, res) => {
    const result = await PrescriptionServices.getRxUnmatchedTestsIntoDb(req.query);

    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "OK",
        data: result,
    });
});

const deleteRxUnmatchedTest: RequestHandler = catchAsync(async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new AppError(status.BAD_REQUEST, "Invalid id");
    }

    const result = await PrescriptionServices.deleteRxUnmatchedTestIntoDb(id);

    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "OK",
        data: result,
    });
});

const findByQRCodePrescription: RequestHandler = catchAsync(async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const result = await PrescriptionServices.findByQRCodePrescriptionIntoDb(req.params.publicTokenId as string);

    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "OK",
        data: result,
    });
});

const findByAllPatientInfo: RequestHandler = catchAsync(async (req, res) => {
    const result = await PrescriptionServices.findByAllPatientInfoIntoDB(req.query)
    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "Find All Patient Info successfully",
        data: result,
    });
});


const PrescriptionController = {
    createNewPrescription,
    updatePrescription,
    deletePrescription,
    findByAllPrescription,
    findBySpecificPrescription,
    findByAllPrescriptionAdmin,
    findByPrescriptionGrowth,
    RxUnmatchedMedicine,
    deleteRxUnmatchedMedicine,
    getRxUnmatchedTests,
    deleteRxUnmatchedTest,
    findByQRCodePrescription,
    findByAllPatientInfo
};

export default PrescriptionController