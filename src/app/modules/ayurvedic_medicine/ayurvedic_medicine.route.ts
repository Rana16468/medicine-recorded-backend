import express from "express";
import validationRequest from "../../middlewares/validationRequest";
import AyurvedicMedicineController from "./ayurvedic_medicine.controller";
import AyurvedicMedicineValidation from "./ayurvedic_medicine.validation";

const router = express.Router();

router.post(
  "/",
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
  validationRequest(
    AyurvedicMedicineValidation.updateAyurvedicMedicineZodSchema,
  ),
  AyurvedicMedicineController.updateAyurvedicMedicine,
);

router.delete(
  "/:id",
  validationRequest(
    AyurvedicMedicineValidation.deleteAyurvedicMedicineZodSchema,
  ),
  AyurvedicMedicineController.deleteAyurvedicMedicine,
);

const AyurvedicMedicineRoutes = router;
export default AyurvedicMedicineRoutes;
