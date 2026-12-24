import express from "express";
import validationRequest from "../../middlewares/validationRequest";
import DiagnosticTestController from "./diagnostic_test.controller";
import DiagnosticTestValidation from "./diagnostic_test.validation";
import auth from "../../middlewares/auth";
import { Role } from "@prisma/client";

const router = express.Router();

router.post(
  "/",
  auth(Role.ADMIN),
  validationRequest(
    DiagnosticTestValidation.createDiagnosticTestZodSchema,
  ),
  DiagnosticTestController.createDiagnosticTests,
);

router.get("/", DiagnosticTestController.getDiagnosticTests);

router.get(
  "/:id",
  validationRequest(
    DiagnosticTestValidation.getDiagnosticTestByIdZodSchema,
  ),
  DiagnosticTestController.getDiagnosticTestById,
);

router.patch(
  "/:id",
   auth(Role.ADMIN),
  validationRequest(
    DiagnosticTestValidation.updateDiagnosticTestZodSchema,
  ),
  DiagnosticTestController.updateDiagnosticTest,
);

router.delete(
  "/:id",
   auth(Role.ADMIN),
  validationRequest(
    DiagnosticTestValidation.deleteDiagnosticTestZodSchema,
  ),
  DiagnosticTestController.deleteDiagnosticTest,
);

const DiagnosticTestRoutes = router;
export default DiagnosticTestRoutes;