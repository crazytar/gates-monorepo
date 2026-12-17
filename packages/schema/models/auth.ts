import { z } from "zod";

const Password = z
  .string()
  .trim()
  .refine((val) => val.length >= 8, { error: "Пароль должен содержать минимум 8 символов" })
  .refine((val) => /[A-Za-z]/.test(val), { error: "Пароль должен содержать хотя бы одну букву." })
  .refine((val) => /\d/.test(val), { error: "Пароль должен содержать хотя бы одну цифру." });
const PasswordNullish = z
  .string()
  .trim()
  .refine((val) => !val || val.length >= 8, { error: "Пароль должен содержать минимум 8 символов" })
  .refine((val) => !val || /[A-Za-z]/.test(val), { error: "Пароль должен содержать хотя бы одну букву." })
  .refine((val) => !val || /\d/.test(val), { error: "Пароль должен содержать хотя бы одну цифру." });
// const passwordObject = z.string().min(8, { message: "Пароль должен содержать минимум 8 символов" })
//     .regex(/[a-zA-Z]/, { error: 'Пароль должен содержать хотя бы одну букву.' })
//     .regex(/[0-9]/, { error: 'Пароль должен содержать хотя бы одну цифру.' })
//     // .regex(/[^a-zA-Z0-9]/, {
//     //     error: 'Contain at least one special character.',
//     // })
//     .trim();
const ruPhone = z
  .string()
  .regex(/^\+7\d{10}$/, { message: "Неверный формат номера телефона, должен быть в формате +7XXXXXXXXXX" });
export const loginSchema = z.object({
  phone: ruPhone,
  password: Password,
});
export const passwordSchema = z
  .object({
    password: Password,
    confirmPassword: Password,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

const userDataSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Имя должно содержать минимум 2 символа" })
    .max(20, { message: "Имя должно содержать максимум 20 символов" }),
  phone: ruPhone,
  email: z.email({ message: "Проверьте правильность email " }),
  adress: z.string().min(20, { message: "Адрес должен содержать минимум 20 символов" }),
  // TODO: next add selection of service company here
});
export const registerSchema = z.intersection(userDataSchema, passwordSchema);

const profileSchemaOptional = userDataSchema.partial();

export const profileSchema = profileSchemaOptional
  .extend({
    image: z
      .file()
      .max(1_000_000, { error: "Размер файла не должен превышать 1 МБ" })
      .mime(["image/jpeg", "image/png"], { error: "Файл должен быть в формате JPEG или PNG" })
      .or(z.string())
      .nullish(),
    password: z.nullish(PasswordNullish),
    confirmPassword: z.nullish(PasswordNullish),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

export type LoginSchemaType = z.infer<typeof loginSchema>;
export type RegisterSchemaType = z.infer<typeof registerSchema>;
export type ProfileSchemaType = Partial<z.infer<typeof profileSchema>>;
export type NewPasswordSchemaType = z.infer<typeof passwordSchema>;

// export const SignInSchema = z.object({
//   email: z.string().min(1, "Email is required").email("Invalid email address"),
//   password: z.string().min(8, "Password must be at least 8 characters"),
// });

// export type SignInFormValues = z.infer<typeof SignInSchema>;

// export const SignUpSchema = z
//   .object({
//     name: z.string().min(2, "Name must be at least 2 characters"),
//     email: z.string().min(1, "Email is required").email("Invalid email address"),
//     password: z.string().min(8, "Password must be at least 8 characters"),
//     confirmPassword: z.string().min(1, "Please confirm your password"),
//   })
//   .refine((data) => data.password === data.confirmPassword, {
//     message: "Passwords do not match",
//     path: ["confirmPassword"],
//   });

// export type SignUpFormValues = z.infer<typeof SignUpSchema>;
