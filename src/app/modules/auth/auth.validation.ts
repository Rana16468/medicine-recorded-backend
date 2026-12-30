import { z } from 'zod';

// Login / Auth Zod Validation Schema
const loginZodSchema = z.object({
  body: z.object({
    email: z
      .string({
        error: 'Email is required',
      })
      .email('Invalid email address'),

    password: z
      .string({
        error: 'Password is required',
      })
      .min(1, 'Password cannot be empty'),

    os: z.string().optional(),
    browser: z.string().optional(),
    device: z.string().optional(),
    ipAddress: z.string().optional(),
  }),
});

// Infer TypeScript Type directly from Zod Schema
export type TAuthInput = z.infer<typeof loginZodSchema>['body'];

const changePasswordZodSchema = z.object({
  body: z.object({
    oldPassword: z.string({ error: 'Old password is required' }).min(6, 'Old password must be at least 6 characters long'),
    newPassword: z.string({ error: 'New password is required' }).min(6, 'New password must be at least 6 characters long'),
  }),
});

const requestTokenValidationSchema = z.object({
  cookies: z.object({
    refreshToken: z.string({ error: "Refresh Token is Required" }),
  }),
});



const latitudeSchema = z
  .number({ error: "Latitude অবশ্যই একটি সংখ্যা হতে হবে" })
  .min(-90, "Latitude -90 থেকে 90 এর মধ্যে হতে হবে")
  .max(90, "Latitude -90 থেকে 90 এর মধ্যে হতে হবে")
  .optional()
  .nullable();

const longitudeSchema = z
  .number({ error: "Longitude অবশ্যই একটি সংখ্যা হতে হবে" })
  .min(-180, "Longitude -180 থেকে 180 এর মধ্যে হতে হবে")
  .max(180, "Longitude -180 থেকে 180 এর মধ্যে হতে হবে")
  .optional()
  .nullable();

const createDoctorInfoZodSchema = z.object({
  body: z.object({

    name: z.string({ error: "name is  required" }).min(1).max(50),
    cPhoneNumber: z
      .string({ error: "চেম্বারের ফোন নম্বর আবশ্যক" })
      .trim()
      .min(11, "ফোন নম্বর কমপক্ষে ১১ অক্ষরের হতে হবে")
      .max(20, "ফোন নম্বর সর্বোচ্চ ২০ অক্ষরের হতে পারবে"),

    cAddress: z
      .string({ error: "চেম্বারের ঠিকানা আবশ্যক" })
      .trim()
      .min(5, "সঠিক ঠিকানা লিখুন")
      .max(300, "ঠিকানা সর্বোচ্চ ৩০০ অক্ষরের হতে পারবে"),

    degrees: z
      .string({ error: "ডিগ্রি উল্লেখ করা আবশ্যক" })
      .trim()
      .min(2, "কমপক্ষে একটি ডিগ্রি লিখুন")
      .max(160, "ডিগ্রি সর্বোচ্চ ১৬০ অক্ষরের হতে পারবে"),

    specialty: z
      .string({ error: "বিশেষজ্ঞতা (Specialty) আবশ্যক" })
      .trim()
      .min(2, "বিশেষজ্ঞতা লিখুন")
      .max(120, "বিশেষজ্ঞতা সর্বোচ্চ ১২০ অক্ষরের হতে পারবে").optional(),

    hospitalName: z
      .string({ error: "হাসপাতাল বা চেম্বারের নাম আবশ্যক" })
      .trim()
      .min(2, "হাসপাতালের নাম লিখুন")
      .max(200, "হাসপাতালের নাম সর্বোচ্চ ২০০ অক্ষরের হতে পারবে").optional(),

    bmdcRegNo: z
      .string({ error: "BMDC রেজিস্ট্রেশন নম্বর আবশ্যক" })
      .trim()
      .min(3, "সঠিক BMDC নম্বর দিন")
      .max(24, "BMDC নম্বর সর্বোচ্চ ২৪ অক্ষরের হতে পারবে")
      .transform((val) => val.toUpperCase()),

    latitude: latitudeSchema,
    longitude: longitudeSchema,
  }),
});

const AuthValidation = {
  loginZodSchema,
  changePasswordZodSchema,
  requestTokenValidationSchema,
  createDoctorInfoZodSchema
};

export default AuthValidation;