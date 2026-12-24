import express from "express";
import validationRequest from "../../middlewares/validationRequest";
import HomeopathicAndBiochemicMedicineController from "./homeopathic_and_biochemic.controller";
import HomeopathicAndBiochemicMedicineValidation from "./homeopathic_and_biochemic.validation";
import auth from "../../middlewares/auth";
import { Role } from "@prisma/client";

const router = express.Router();

router.post(
  "/",
    auth(Role.ADMIN),
  validationRequest(
    HomeopathicAndBiochemicMedicineValidation.createHomeopathicAndBiochemicMedicineZodSchema,
  ),
  HomeopathicAndBiochemicMedicineController.createHomeopathicAndBiochemicMedicines,
);

router.get(
  "/",
  HomeopathicAndBiochemicMedicineController.getHomeopathicAndBiochemicMedicines,
);

router.get(
  "/:id",
  validationRequest(
    HomeopathicAndBiochemicMedicineValidation.getHomeopathicAndBiochemicMedicineByIdZodSchema,
  ),
  HomeopathicAndBiochemicMedicineController.getHomeopathicAndBiochemicMedicineById,
);

router.patch(
  "/:id",
  auth(Role.ADMIN),
  validationRequest(
    HomeopathicAndBiochemicMedicineValidation.updateHomeopathicAndBiochemicMedicineZodSchema,
  ),
  HomeopathicAndBiochemicMedicineController.updateHomeopathicAndBiochemicMedicine,
);

router.delete(
  "/:id",
    auth(Role.ADMIN),
  validationRequest(
    HomeopathicAndBiochemicMedicineValidation.deleteHomeopathicAndBiochemicMedicineZodSchema,
  ),
  HomeopathicAndBiochemicMedicineController.deleteHomeopathicAndBiochemicMedicine,
);

const HomeopathicAndBiochemicMedicineRoutes = router;
export default HomeopathicAndBiochemicMedicineRoutes;
