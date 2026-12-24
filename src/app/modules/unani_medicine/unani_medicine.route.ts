import express from "express";
import validationRequest from "../../middlewares/validationRequest";
import UnaniMedicineController from "./unani_medicine.controller";
import UnaniMedicineValidation from "./unani_medicine.validation";
import auth from "../../middlewares/auth";
import { Role } from "@prisma/client";

const router = express.Router();

router.post(
  "/",
  auth(Role.ADMIN),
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
  auth(Role.ADMIN),
  validationRequest(UnaniMedicineValidation.updateUnaniMedicineZodSchema),
  UnaniMedicineController.updateUnaniMedicine,
);

router.delete(
  "/:id",
  auth(Role.ADMIN),
  validationRequest(UnaniMedicineValidation.deleteUnaniMedicineZodSchema),
  UnaniMedicineController.deleteUnaniMedicine,
);

const UnaniMedicineRoutes = router;
export default UnaniMedicineRoutes;
