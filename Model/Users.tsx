import { z } from "zod";

export const registerFormSchema = z
  .object({
    username: z.string().min(3, "username minimal 3 karakter"),
    email: z.string().email("format email salah"),
    password: z
      .string()
      .min(8, "password minimal 8 karakter")
      .regex(/[A-Z]/, "password harus mengandung 1 huruf besar")
      .regex(/[0-9]/, "password harus mengandung 1 angka"),
    repeatPassword: z.string().min(1, "repeat password wajib diisi"),
  })
  .superRefine((args, ctx) => {
    //untuk validasi custom harus di luar z object
    if (args.password !== args.repeatPassword) {
      ctx.addIssue({
        code: "custom",
        message: "password dan repeat password harus sama",
        path: ["repeatPassword"],
      });
    }
  });
