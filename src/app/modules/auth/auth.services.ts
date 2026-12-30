import { DoctorInformations, Prisma, Status } from "@prisma/client";
import bcrypt from "bcrypt";
import httpStatus from "http-status";

import config from "../../config";


import catchError from "../../errors/catchError";
import { jwtHelpers } from "../../helper/jwtHelpers";
import prisma from "../../shared/prisma";
import { TAuth, TChanagePassword } from "./auth.interface";
import AppError from "../../errors/AppError";
import { DOCTOR_SELECT, TUpsertDoctorInfoInput } from "./auth.constant";

type TJwtPayload = {
    id: string;
    role: string;
    email: string;
};

const loginAdminAccountIntoDb = async (payload: TAuth) => {
    try {
        const { email, password } = payload;

        if (!email) {
            throw new AppError(
                httpStatus.BAD_REQUEST,
                "Please provide an email or phone number to log in."
            );
        }

        const user = await prisma.user.findFirst({
            where: {
                OR: [
                    ...(email ? [{ email }] : []),
                ],
            },
        });

        if (!user) {
            throw new AppError(httpStatus.NOT_FOUND, "User account not found.");
        }


        if (user.isDeleted) {
            throw new AppError(
                httpStatus.FORBIDDEN,
                "This account has been deleted. Please contact support."
            );
        }

        if (user.status === Status.BLOCKED) {
            throw new AppError(
                httpStatus.FORBIDDEN,
                "Your account has been blocked. You cannot log in."
            );
        }

        // 4. Validate Password
        if (!user.password) {
            throw new AppError(
                httpStatus.UNAUTHORIZED,
                "Password not set for this account. Try social login or reset password."
            );
        }

        const isPasswordMatched = await bcrypt.compare(password, user.password);
        if (!isPasswordMatched) {
            throw new AppError(httpStatus.UNAUTHORIZED, "Invalid login credentials.");
        }

        if (!config.jwt_access_secret || !config.jwt_refresh_secret) {
            throw new AppError(
                httpStatus.INTERNAL_SERVER_ERROR,
                "JWT Secret keys are missing from system configuration."
            );
        }
        const jwtPayload = {
            id: user.id,
            role: user.role,
            email: user.email,

        };

        const accessToken = jwtHelpers.generateToken(
            jwtPayload as TJwtPayload,
            config.jwt_access_secret as string,
            config.expires_in as string
        );

        const refreshToken = jwtHelpers.generateToken(
            jwtPayload as TJwtPayload,
            config.jwt_refresh_secret as string,
            config.refresh_expires_in as string
        );

        await prisma.user.update({
            where: { id: user.id },
            data: {

                ...(payload.os && { os: payload.os }),
                ...(payload.browser && { browser: payload.browser }),
                ...(payload.device && { device: payload.device }),
                ...(payload.ipAddress && { ipAddress: payload.ipAddress }),
            },
        });

        return {
            accessToken,
            refreshToken
        };
    } catch (error) {
        throw catchError(error, "Failed to authenticate user");
    }
};

const changePasswordIntoDB = async (

    payload: TChanagePassword,
    userId: string,
) => {
    try {
        const { oldPassword, newPassword } = payload;

        // 1. Fetch user & check all flags early
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                password: true,
                status: true,
                isDeleted: true,
                isVerify: true
            },
        });

        if (!user) {
            throw new AppError(httpStatus.NOT_FOUND, 'User account not found.');
        }

        if (user.isDeleted) {
            throw new AppError(
                httpStatus.FORBIDDEN,
                'This account has been deleted. Please contact support.'
            );
        }

        if (user.status === Status.BLOCKED) {
            throw new AppError(
                httpStatus.FORBIDDEN,
                'Your account has been blocked.'
            );
        }

        if (!user.isVerify) {
            throw new AppError(
                httpStatus.FORBIDDEN,
                'Your account is not verified yet.'
            );
        }

        if (!user.password) {
            throw new AppError(
                httpStatus.BAD_REQUEST,
                'No password set for this account. Set a password via reset flow.'
            );
        }

        // 2. Validate Old Password
        const isPasswordMatched = await bcrypt.compare(oldPassword, user.password);
        if (!isPasswordMatched) {
            throw new AppError(
                httpStatus.UNAUTHORIZED,
                'Old password does not match.'
            );
        }

        // 3. Prevent using the same old password as new password
        if (oldPassword === newPassword) {
            throw new AppError(
                httpStatus.BAD_REQUEST,
                'New password cannot be the same as old password.'
            );
        }

        // 4. Hash New Password
        const hashedNewPassword = await bcrypt.hash(
            newPassword,
            Number(config.bcrypt_salt_rounds) || 10
        );

        // 5. Update password using ONLY primary key in `where`
        await prisma.user.update({
            where: { id: user.id },
            data: {
                password: hashedNewPassword,
            },
        });

        return {
            message: 'Password changed successfully.',
        };
    } catch (error) {
        throw catchError(error, 'Failed to change password');
    }
};

const findBySpecificUserProfileIntoDb = async (userId: string) => {
    try {
        const user = await prisma.user.findUniqueOrThrow({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                status: true,
                photo: true,
                isVerify: true,
                os: true,
                browser: true,
                device: true,
                createdAt: true
            }
        });
        if (!user) {
            throw new AppError(httpStatus.NOT_FOUND, 'User not found.');
        }
        return user;
    } catch (error) {
        throw catchError(error, 'Failed to fetch user profile');
    }
};

const refreshTokenIntoDb = async (token: string) => {
    try {
        const decoded = jwtHelpers.verifyToken(
            token,
            config.jwt_refresh_secret as string
        );

        const { id } = decoded;

        const isUserExist = await prisma.user.findFirst({
            where: {
                id: id,
                isVerify: true,
                status: Status.ACTIVE
            },
            select: {
                id: true,
                isVerify: true,
                email: true,
                role: true,
            },
        });

        if (!isUserExist) {
            throw new AppError(httpStatus.NOT_FOUND, "User not found", "");
        }

        let accessToken: string | null = null;

        if (isUserExist.isVerify) {
            const jwtPayload = {
                id: isUserExist.id,
                role: isUserExist.role.toString(),
                email: isUserExist.email,
            };

            try {
                accessToken = jwtHelpers.generateToken(
                    jwtPayload as TJwtPayload,
                    config.jwt_access_secret as string,
                    config.expires_in as string
                );
            } catch (error: unknown) {
                catchError(error, "Token generation failed");
            }
        }

        return {
            accessToken,
        };
    } catch (error: unknown) {
        catchError(error, "Invalid or expired refresh token");
    }
};



function pickDoctorFields(input: TUpsertDoctorInfoInput) {
    const updateData: Prisma.DoctorInformationsUncheckedUpdateInput = {};

    if (input.cPhoneNumber !== undefined) updateData.cPhoneNumber = input.cPhoneNumber.trim();
    if (input.cAddress !== undefined) updateData.cAddress = input.cAddress.trim();
    if (input.degrees !== undefined) updateData.degrees = input.degrees.trim();
    if (input.specialty !== undefined) {
        updateData.specialty = input.specialty ? input.specialty.trim() : null;
    }
    if (input.hospitalName !== undefined) {
        updateData.hospitalName = input.hospitalName ? input.hospitalName.trim() : null;
    }
    if (input.bmdcRegNo !== undefined) {
        updateData.bmdcRegNo = input.bmdcRegNo.trim().toUpperCase();
    }
    if (input.latitude !== undefined) updateData.latitude = input.latitude;
    if (input.longitude !== undefined) updateData.longitude = input.longitude;

    return updateData;
}

const updateDoctorInformationIntoDb = async (
    payload: TUpsertDoctorInfoInput,
    userId: string
) => {
    try {
        const trimmedName = payload.name?.trim();
        const doctorUpdate = pickDoctorFields(payload);

        return await prisma.$transaction(async (tx) => {
            const userPromise = trimmedName
                ? tx.user.update({
                    where: { id: userId },
                    data: { name: trimmedName },
                    select: { id: true, name: true },
                })
                : Promise.resolve(null);

            const doctorCreate: Prisma.DoctorInformationsUncheckedCreateInput = {
                userId,
                cPhoneNumber: (doctorUpdate.cPhoneNumber as string) ?? "",
                cAddress: (doctorUpdate.cAddress as string) ?? "",
                degrees: (doctorUpdate.degrees as string) ?? "",
                bmdcRegNo: (doctorUpdate.bmdcRegNo as string) ?? "",
                specialty: (doctorUpdate.specialty as string | null) ?? null,
                hospitalName: (doctorUpdate.hospitalName as string | null) ?? null,
                latitude: (doctorUpdate.latitude as Prisma.Decimal | null) ?? null,
                longitude: (doctorUpdate.longitude as Prisma.Decimal | null) ?? null,
            };

            const doctorPromise = tx.doctorInformations.upsert({
                where: { userId },
                create: doctorCreate,
                update: doctorUpdate,
                select: DOCTOR_SELECT,
            });


            const [user, doctorInfo] = await Promise.all([userPromise, doctorPromise]);

            return { status: true, message: "successfully update" };
        });
    } catch (error: unknown) {
        catchError(error, "Failed to save doctor information");
    }
};


const findByDoctorInformationIntoDb = async (userId: string) => {

    try {
       

        const result = await prisma.doctorInformations.findFirst({
            where: {
                userId
            },
            select: {
                id: true,
                cPhoneNumber: true,
                cAddress: true,
                bmdcRegNo: true,
                degrees: true,
                hospitalName: true,
                specialty: true,

                user: {
                    select: {
                        name: true
                    }
                }


            }
        });

        return result

    }
    catch (error) {

        catchError(error, "Failed to save doctor information");

    }
}

const AuthService = {
    loginAdminAccountIntoDb,
    changePasswordIntoDB,
    findBySpecificUserProfileIntoDb,
    refreshTokenIntoDb,
    updateDoctorInformationIntoDb,
    findByDoctorInformationIntoDb
};

export default AuthService;