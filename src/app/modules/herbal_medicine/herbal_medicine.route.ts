import express from "express";
import validationRequest from "../../middlewares/validationRequest";
import HerbalMedicineController from "./herbal_medicine.controller";
import HerbalMedicineValidation from "./herbal_medicine.validation";

const router = express.Router();

router.post(
  "/",
  validationRequest(HerbalMedicineValidation.createHerbalMedicineZodSchema),
  HerbalMedicineController.createHerbalMedicines,
);

router.get("/", HerbalMedicineController.getHerbalMedicines);

router.get(
  "/:id",
  validationRequest(HerbalMedicineValidation.getHerbalMedicineByIdZodSchema),
  HerbalMedicineController.getHerbalMedicineById,
);

router.patch(
  "/:id",
  validationRequest(HerbalMedicineValidation.updateHerbalMedicineZodSchema),
  HerbalMedicineController.updateHerbalMedicine,
);

router.delete(
  "/:id",
  validationRequest(HerbalMedicineValidation.deleteHerbalMedicineZodSchema),
  HerbalMedicineController.deleteHerbalMedicine,
);

const HerbalMedicineRoutes = router;
export default HerbalMedicineRoutes;
