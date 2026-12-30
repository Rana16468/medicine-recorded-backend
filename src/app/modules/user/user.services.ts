
import { Role, Status, User } from "@prisma/client";
import AppError from "../../errors/AppError";
import prisma from "../../shared/prisma";

import httpStatus from 'http-status'
import config from "../../config";
import { jwtHelpers } from "../../helper/jwtHelpers";
import bcrypt from 'bcrypt'
import catchError from "../../errors/catchError";
import { TJwtPayload } from "./user.interface";
import { BuiltQuery, meta, QueryBuilder } from "../../builder/QueryBuilder";
import { filterableFields, searchableFields } from "./user.constant";


const createUserIntoDb = async (
    payload: Partial<User> & Pick<User, "email">
) => {
    const { user, created } = await prisma.$transaction(async (tx) => {



        const existingUser = await tx.user.findFirst({
            where: { email: payload.email },
            select: {
                id: true,
                role: true,
                email: true,
                status: true,
                isDeleted: true,
            },
        });

        if (existingUser) {
            if (existingUser.isDeleted) {
                throw new AppError(
                    httpStatus.FORBIDDEN,
                    "This account has been deleted. Please contact support."
                );
            }

            if (existingUser.status === Status.BLOCKED) {
                throw new AppError(
                    httpStatus.FORBIDDEN,
                    "Your account has been blocked. You cannot sign in."
                );
            }


            if (payload.role && existingUser.role !== payload.role) {
                throw new AppError(
                    httpStatus.BAD_REQUEST,
                    `An account with email '${payload.email}' already exists as a '${existingUser.role}'. You cannot register as a '${payload.role}' with the same email. Please use a different email.`
                );
            }


            const updatedUser = await tx.user.update({
                where: { id: existingUser.id },
                data: {
                    os: payload.os,
                    browser: payload.browser,
                    device: payload.device,
                    photo: payload.photo ?? undefined,
                },
                select: {
                    id: true,
                    role: true,
                    email: true,
                },
            });

            return { user: updatedUser, created: false };
        }


        if (!payload.role) {
            throw new AppError(
                httpStatus.BAD_REQUEST,
                "Role is required to create an account."
            );
        }

        if (!payload.name) {
            throw new AppError(
                httpStatus.BAD_REQUEST,
                "Name is required to create an account."
            );
        }

        const newUser = await tx.user.create({
            data: {
                name: payload.name,
                role: payload.role,
                email: payload.email,
                photo: payload.photo,
                os: payload.os,
                browser: payload.browser,
                device: payload.device,
                isVerify: true,
                status: Status.ACTIVE,
            },
            select: {
                id: true,
                role: true,
                email: true,
            },
        });

        return { user: newUser, created: true };
    });

    const jwtPayload: TJwtPayload = {
        id: user.id,
        role: user.role,
        email: user.email ?? "",
    };

    const accessToken = jwtHelpers.generateToken(
        jwtPayload,
        config.jwt_access_secret as string,
        config.expires_in as string
    );

    const refreshToken = jwtHelpers.generateToken(
        jwtPayload,
        config.jwt_refresh_secret as string,
        config.refresh_expires_in as string
    );

    return { accessToken, refreshToken };
};

type TTokenPayload = {
    id: string;
    role: Role;
    email?: string;
};

type TCreateAccountPayload = Partial<
    Omit<User, 'id' | 'createdAt' | 'updatedAt'>
> & {
    name: string;
    email: string;
    phone?: string;
};

const createAccountIntoDb = async (payload: TCreateAccountPayload) => {
    try {

        const normalizedEmail = payload.email?.trim();

        if (!normalizedEmail) {
            throw new AppError(
                httpStatus.BAD_REQUEST,
                'Email is required to create an account'
            );
        }

        const existingUser = await prisma.user.findFirst({
            where: { email: normalizedEmail },
            select: {
                id: true,
                status: true,
                isDeleted: true,
                email: true,
                role: true,
            },
        });

        if (existingUser?.isDeleted) {
            throw new AppError(
                httpStatus.FORBIDDEN,
                'This account has been deleted. Please contact support.'
            );
        }

        if (existingUser?.status === Status.BLOCKED) {
            throw new AppError(
                httpStatus.FORBIDDEN,
                'Your account has been blocked. You cannot sign in.'
            );
        }

        if (!config.jwt_access_secret || !config.jwt_refresh_secret) {
            throw new AppError(
                httpStatus.INTERNAL_SERVER_ERROR,
                'JWT Secret keys are not defined in the configuration'
            );
        }

        const saltRounds = Number(config.bcrypt_salt_rounds) || 10;
        const hashedPassword = payload.password
            ? await bcrypt.hash(payload.password, saltRounds)
            : undefined;

        // Strip non-Prisma or Prisma-managed fields before writing
        const {
            phone: _phone,
            password: _password,
            email: _email,
            role: _role,
            status: _status,
            isVerify: _isVerify,
            ...restPayload
        } = payload;

        const userData = {
            ...restPayload,
            name: payload.name.trim(),
            email: normalizedEmail,
            ...(hashedPassword && { password: hashedPassword }),
            role: payload.role ?? Role.ADMIN,
            status: Status.ACTIVE,
            isVerify: payload.isVerify ?? true,
        };

        const user = existingUser
            ? await prisma.user.update({
                where: { id: existingUser.id },
                data: userData,
            })
            : await prisma.user.create({
                data: userData,
            });

        const jwtPayload: TTokenPayload = {
            id: user.id,
            role: user.role,
            email: user.email ?? undefined,
        };

        const accessToken = jwtHelpers.generateToken(
            jwtPayload,
            config.jwt_access_secret as string,
            config.expires_in as string
        );

        const refreshToken = jwtHelpers.generateToken(
            jwtPayload,
            config.jwt_refresh_secret as string,
            config.refresh_expires_in as string
        );

        return {
            accessToken,
            refreshToken,
        };

    }
    catch (error) {
        throw catchError(error);
    }
};



const avaterIntoDb = async (userId: string) => {
    try {
        const result = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                name: true,

            }
        });

        return result


    } catch (error) {
        throw catchError(error, 'Failed to update avatar');
    }
};

const createGoogleAuthIntoDb = async (payload: User) => {

    try {

        const result = await prisma.$transaction(async (tx) => {

            const isExistUser = await tx.user.findFirst({
                where: {
                    email: payload.email
                }
            });

            if (isExistUser) {
                return "this account alredy exist"
            }
            const create = await prisma.user.create({
                data: payload
            });

            return { create }


        });

        return result

    }
    catch (error) {
        throw catchError(error);
    }


}

const findByAllUserIntoDb = async (
    query: Record<string, unknown>
) => {
    try {
        const queryBuilder = new QueryBuilder(query);



        const {
            where,
            orderBy,
            skip,
            take,
            page,
            limit,
        } = queryBuilder
            .search(searchableFields)
            .filter(filterableFields)
            .scope({
                isDeleted: false
            })
            .build("createdAt", [
                "createdAt",
                "updatedAt",
                "name",
                "email",
            ]);

        const [users, total] = await prisma.$transaction([
            prisma.user.findMany({
                where,
                orderBy,
                skip,
                take,
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                    status: true,
                    os: true,
                    browser: true,
                    device: true,
                    isVerify: true,
                    photo: true,
                    isDeleted: true,
                    createdAt: true,
                    updatedAt: true,
                },
            }),

            prisma.user.count({
                where,
            }),
        ]);

        return {
            meta: meta(total, { page, limit } as BuiltQuery),
            data: users,
        };

    } catch (error) {
        throw catchError(error);
    }
};

const findByAllMedicineCountIntoDb = async () => {
    try {
        const [
            allopathicCount,
            ayurvedicCount,
            herbalCount,
            unaniCount,
            homeopathicAndBiochemicCount,
            diagnosticTestCount,
        ] = await Promise.all([
            prisma.allopathicMedicine.count(),
            prisma.ayurvedicMedicine.count(),
            prisma.herbalMedicine.count(),
            prisma.unaniMedicine.count(),
            prisma.homeopathicAndBiochemicMedicine.count(),
            prisma.diagnosticTest.count(),
        ]);

        const totalMedicineCount =
            allopathicCount +
            ayurvedicCount +
            herbalCount +
            unaniCount +
            homeopathicAndBiochemicCount;

        return {
            allopathicCount,
            ayurvedicCount,
            herbalCount,
            unaniCount,
            homeopathicAndBiochemicCount,
            diagnosticTestCount,
            totalMedicineCount,
            totalWithDiagnosticsCount: totalMedicineCount + diagnosticTestCount,
        };
    } catch (error) {
        throw catchError(error);
    }
};


const getUserGrowthIntoDb = async (query: { year?: string }) => {
  try {
    const parsedYear = query.year ? parseInt(query.year, 10) : new Date().getFullYear();
    const year = Number.isNaN(parsedYear) ? new Date().getFullYear() : parsedYear;

    const cacheKey = `user_growth_${year}`;

   

    const previousYear = year - 1;

    const currentStart = new Date(`${year}-01-01T00:00:00.000Z`);
    const currentEnd = new Date(`${year}-12-31T23:59:59.999Z`);

    const previousStart = new Date(`${previousYear}-01-01T00:00:00.000Z`);
    const previousEnd = new Date(`${previousYear}-12-31T23:59:59.999Z`);

    const [currentYearUsers, previousYearTotal] = await Promise.all([
      prisma.user.findMany({
        where: {
          createdAt: {
            gte: currentStart,
            lte: currentEnd,
          },
        },
        select: {
          createdAt: true,
        },
      }),
      prisma.user.count({
        where: {
          createdAt: {
            gte: previousStart,
            lte: previousEnd,
          },
        },
      }),
    ]);

    const monthCounts = new Map<number, number>();
    for (const u of currentYearUsers) {
      const month = u.createdAt.getUTCMonth() + 1; // 1 - 12 (UTC, Mongo $month-এর সাথে মিল রেখে)
      monthCounts.set(month, (monthCounts.get(month) ?? 0) + 1);
    }

    const monthlyStats = Array.from({ length: 12 }, (_, idx) => {
      const month = idx + 1;
      return {
        year,
        month,
        count: monthCounts.get(month) ?? 0,
      };
    });

    const currentYearTotal = currentYearUsers.length;

    let yearlyGrowth = 0;
    if (previousYearTotal > 0) {
      yearlyGrowth =
        ((currentYearTotal - previousYearTotal) / previousYearTotal) * 100;
    } else if (currentYearTotal > 0) {
      yearlyGrowth = 100;
    }

    const result = {
      monthlyStats,
      yearlyGrowth: Number(yearlyGrowth.toFixed(2)),
      year,
    };

    
    return result;
  } catch (error) {
    throw catchError(
      error,
      "server error by the get user growth into db section"
    );
  }
};




const UserService = {
    createUserIntoDb,
    createAccountIntoDb,
    avaterIntoDb,
    createGoogleAuthIntoDb,
    findByAllUserIntoDb,
    findByAllMedicineCountIntoDb,
    getUserGrowthIntoDb
};

export default UserService;