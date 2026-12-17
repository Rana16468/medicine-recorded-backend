import express from "express";
import validationRequest from "../../middlewares/validationRequest";
import AllopathicMedicineController from "./allopathic_medicine.controller";
import AllopathicMedicineValidation from "./allopathic_medicine.validation";

const router = express.Router();

router.post(
  "/",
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
  validationRequest(
    AllopathicMedicineValidation.updateAllopathicMedicineZodSchema,
  ),
  AllopathicMedicineController.updateAllopathicMedicine,
);

router.delete(
  "/:id",
  validationRequest(
    AllopathicMedicineValidation.deleteAllopathicMedicineZodSchema,
  ),
  AllopathicMedicineController.deleteAllopathicMedicine,
);

const AllopathicMedicineRoutes = router;
export default AllopathicMedicineRoutes;
