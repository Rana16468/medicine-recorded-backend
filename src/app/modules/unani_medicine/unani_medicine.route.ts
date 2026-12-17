import express from "express";
import validationRequest from "../../middlewares/validationRequest";
import UnaniMedicineController from "./unani_medicine.controller";
import UnaniMedicineValidation from "./unani_medicine.validation";

const router = express.Router();

router.post(
  "/",
  validationRequest(UnaniMedicineValidation.createUnaniMedicineZodSchema),
  UnaniMedicineController.createUnaniMedicines,
);

router.get("/", UnaniMedicineController.getUnaniMedicines);

router.get(
  "/:id",
  validationRequest(UnaniMedicineValidation.getUnaniMedicineByIdZodSchema),
  UnaniMedicineController.getUnaniMedicineById,
);

router.patch(
  "/:id",
  validationRequest(UnaniMedicineValidation.updateUnaniMedicineZodSchema),
  UnaniMedicineController.updateUnaniMedicine,
);

router.delete(
  "/:id",
  validationRequest(UnaniMedicineValidation.deleteUnaniMedicineZodSchema),
  UnaniMedicineController.deleteUnaniMedicine,
);

const UnaniMedicineRoutes = router;
export default UnaniMedicineRoutes;
