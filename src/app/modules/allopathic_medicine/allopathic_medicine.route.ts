import express from "express";
import validationRequest from "../../middlewares/validationRequest";
import AllopathicMedicineController from "./allopathic_medicine.controller";
import AllopathicMedicineValidation from "./allopathic_medicine.validation";
import auth from "../../middlewares/auth";
import { Role } from "@prisma/client";

const router = express.Router();

router.post(
  "/",
  auth(Role.ADMIN),
  validationRequest(
    AllopathicMedicineValidation.createAllopathicMedicineZodSchema,
  ),
  AllopathicMedicineController.createAllopathicMedicines,
);

router.get("/", AllopathicMedicineController.getAllopathicMedicines);

router.get(
  "/:id",
  validationRequest(
    AllopathicMedicineValidation.getAllopathicMedicineByIdZodSchema,
  ),
  AllopathicMedicineController.getAllopathicMedicineById,
);

router.patch(
  "/:id",
  auth(Role.ADMIN),
  validationRequest(
    AllopathicMedicineValidation.updateAllopathicMedicineZodSchema,
  ),
  AllopathicMedicineController.updateAllopathicMedicine,
);

router.delete(
  "/:id",
  auth(Role.ADMIN),
  validationRequest(
    AllopathicMedicineValidation.deleteAllopathicMedicineZodSchema,
  ),
  AllopathicMedicineController.deleteAllopathicMedicine,
);

const AllopathicMedicineRoutes = router;
export default AllopathicMedicineRoutes;
