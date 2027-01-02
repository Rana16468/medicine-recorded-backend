
import express from 'express';
import auth from '../../middlewares/auth';
import { Role } from '@prisma/client';
import validationRequest from '../../middlewares/validationRequest';
import PrescriptionValidation from './prescription.validation';
import PrescriptionController from './prescription.controller';

const router = express.Router();

const PrescriptionUpdateRouter = express.Router();

router.post('/create-prescription',
    auth(Role.DOCTOR),
    validationRequest(PrescriptionValidation.createPrescriptionSchema),
    PrescriptionController.createNewPrescription);

PrescriptionUpdateRouter.patch(
    '/:id',
    auth(Role.DOCTOR),
    validationRequest(PrescriptionValidation.updatePrescriptionSchema),
    PrescriptionController.updatePrescription
);

router.use(PrescriptionUpdateRouter);

router.delete("/delete-prescription/:prescriptionId",
    auth(Role.ADMIN),
    PrescriptionController.deletePrescription
);

router.get("/find-all-prescription-user", auth(Role.DOCTOR), PrescriptionController.findByAllPrescription);

router.get("/find-by-specific-prescription/:prescriptionId",
    auth(Role.DOCTOR, Role.ADMIN),
    PrescriptionController.findBySpecificPrescription
)
router.get("/find-all-prescription-admin", auth(Role.ADMIN), PrescriptionController.findByAllPrescriptionAdmin);

router.get('/prescription-growth', auth(Role.ADMIN), PrescriptionController.findByPrescriptionGrowth)


router.get("/find-by-unmatched-medicine", auth(Role.ADMIN), PrescriptionController.RxUnmatchedMedicine)

router.delete("/delete-unmatched-medicine/:id",
    auth(Role.ADMIN),
    PrescriptionController.deleteRxUnmatchedMedicine
)

router.get(
    "/find-by-unmatched-tests",
    auth(Role.ADMIN),
    PrescriptionController.getRxUnmatchedTests
);

router.delete(
    "/delete-unmatched-test/:id",
    auth(Role.ADMIN),
    PrescriptionController.deleteRxUnmatchedTest
);

router.get("/public-token-qr/:publicTokenId", PrescriptionController.findByQRCodePrescription)


router.get("/find-all-patient-info", auth(Role.DOCTOR), PrescriptionController.findByAllPatientInfo)

const PrescriptionRouter = router;

export default PrescriptionRouter


