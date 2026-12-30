import express, { NextFunction, Request, Response } from 'express';
import validationRequest from '../../middlewares/validationRequest';
import UserValidation from './user.validation';
import UserController from './user.controller';
import auth from '../../middlewares/auth';
import { Role } from '@prisma/client';
import upload, { compressImage } from '../../utils/uplodeFile';
import AppError from '../../errors/AppError';
import httpStatus from 'http-status';


const router = express.Router();

router.post('/create-user',
    validationRequest(UserValidation.createUserZodSchema),
    UserController.createUser
);
router.post('/create-admin-account',
    // auth(Role.ADMIN),
    validationRequest(UserValidation.createAdminAccountZodSchema),
    UserController.createAccount
);

router.post("/googleauth",
    validationRequest(UserValidation.createUserZodSchema),
    UserController.createGoogleAuth)

router.get("/find-by-all-user",
    auth(Role.ADMIN),
    UserController.findByAllUser);

router.get("/all-medicine-list", UserController.findByAllMedicineCount)
router.get("/user-growth",   auth(Role.ADMIN),UserController.getUserGrowth)






const UserRoutes = router;
export default UserRoutes;