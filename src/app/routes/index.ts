import express from "express";

import UserRoutes from "../modules/user/user.route";
import AuthRoutes from "../modules/auth/auth.route";
import AllopathicMedicineRoutes from "../modules/allopathic_medicine/allopathic_medicine.route";
import AyurvedicMedicineRoutes from "../modules/ayurvedic_medicine/ayurvedic_medicine.route";
import HerbalMedicineRoutes from "../modules/herbal_medicine/herbal_medicine.route";
import HomeopathicAndBiochemicMedicineRoutes from "../modules/homeopathic_and_biochemic/homeopathic_and_biochemic.route";
import UnaniMedicineRoutes from "../modules/unani_medicine/unani_medicine.route";
import DiagnosticTestRoutes from "../modules/diagnostic_test/diagnostic_test.route";
import PrescriptionRouter from "../modules/prescription/prescription.route";

const router = express.Router();

const moduleRoutes = [
  {
    path: "/user",
    route: UserRoutes,
  },
  {
    path: "/auth",
    route: AuthRoutes,
  },
  {
    path: "/allopathic-medicine",
    route: AllopathicMedicineRoutes,
  },
  {
    path: "/ayurvedic-medicine",
    route: AyurvedicMedicineRoutes,
  },
  {
    path: "/herbal-medicine",
    route: HerbalMedicineRoutes,
  },
  {
    path: "/homeopathic-and-biochemic",
    route: HomeopathicAndBiochemicMedicineRoutes,
  },
  {
    path: "/unani-medicine",
    route: UnaniMedicineRoutes,
  },
  {
    path: "/diagnostic-test",
    route: DiagnosticTestRoutes,
  },
  {
    path: '/prescription',
    route: PrescriptionRouter
  }
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
