import express from "express";
import validationRequest from "../../middlewares/validationRequest";
import AyurvedicMedicineController from "./ayurvedic_medicine.controller";
import AyurvedicMedicineValidation from "./ayurvedic_medicine.validation";
import auth from "../../middlewares/auth";
import { Role } from "@prisma/client";

const router = express.Router();

router.post(
  "/",
  auth(Role.ADMIN),
  validationRequest(
    AyurvedicMedicineValidation.createAyurvedicMedicineZodSchema,
  ),
  AyurvedicMedicineController.createAyurvedicMedicines,
);

router.get("/", AyurvedicMedicineController.getAyurvedicMedicines);

router.get(
  "/:id",
  validationRequest(
    AyurvedicMedicineValidation.getAyurvedicMedicineByIdZodSchema,
  ),
  AyurvedicMedicineController.getAyurvedicMedicineById,
);

router.patch(
  "/:id",
  auth(Role.ADMIN),
  validationRequest(
    AyurvedicMedicineValidation.updateAyurvedicMedicineZodSchema,
  ),
  AyurvedicMedicineController.updateAyurvedicMedicine,
);

router.delete(
  "/:id",
  auth(Role.ADMIN),
  validationRequest(
    AyurvedicMedicineValidation.deleteAyurvedicMedicineZodSchema,
  ),
  AyurvedicMedicineController.deleteAyurvedicMedicine,
);

const AyurvedicMedicineRoutes = router;
export default AyurvedicMedicineRoutes;
