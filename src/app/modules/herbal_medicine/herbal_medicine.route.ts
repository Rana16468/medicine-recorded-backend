import express from "express";
import validationRequest from "../../middlewares/validationRequest";
import HerbalMedicineController from "./herbal_medicine.controller";
import HerbalMedicineValidation from "./herbal_medicine.validation";
import auth from "../../middlewares/auth";
import { Role } from "@prisma/client";

const router = express.Router();

router.post(
  "/",
     auth(Role.ADMIN),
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
  auth(Role.ADMIN),
  validationRequest(HerbalMedicineValidation.updateHerbalMedicineZodSchema),
  HerbalMedicineController.updateHerbalMedicine,
);

router.delete(
  "/:id",
    auth(Role.ADMIN),
  validationRequest(HerbalMedicineValidation.deleteHerbalMedicineZodSchema),
  HerbalMedicineController.deleteHerbalMedicine,
);

const HerbalMedicineRoutes = router;
export default HerbalMedicineRoutes;
