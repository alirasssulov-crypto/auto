import { z } from "zod";

export const phoneSchema = z.object({
  phone: z.string().refine((v) => v.replace(/\D/g, "").length === 11, "Введите номер полностью"),
});
export const otpSchema = z.object({
  code: z.string().regex(/^\d{4}$/, "Код из 4 цифр"),
});
export type PhoneValues = z.infer<typeof phoneSchema>;
export type OtpValues = z.infer<typeof otpSchema>;
