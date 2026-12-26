import { z } from "zod";

const MAX_RESUME_BYTES = 10 * 1024 * 1024; // 10 MB, per the Group's stated limit
const RESUME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const nameField = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(100, "Name is too long.");

const emailField = z
  .string()
  .trim()
  .min(1, "Please enter your email address.")
  .email("Please enter a valid email address.");

const phoneField = z
  .string()
  .trim()
  .min(6, "Please enter a valid phone number.")
  .max(32, "Phone number is too long.")
  .regex(/^[\d\s()+-]+$/, "Phone numbers may only contain digits, spaces and + ( ) -");

export const contactSchema = z.object({
  name: nameField,
  email: emailField,
  phone: z
    .string()
    .trim()
    .max(32, "Phone number is too long.")
    .refine((v) => v === "" || /^[\d\s()+-]{6,}$/.test(v), {
      message: "Please enter a valid phone number.",
    })
    .optional()
    .or(z.literal("")),
  enquiryType: z.string().min(1, "Please choose an enquiry type."),
  subject: z.string().trim().max(150, "Subject is too long.").optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more — at least 10 characters.")
    .max(4000, "Message is too long."),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const careerSchema = z.object({
  name: nameField,
  phone: phoneField,
  email: z
    .string()
    .trim()
    .refine((v) => v === "" || z.string().email().safeParse(v).success, {
      message: "Please enter a valid email address.",
    })
    .optional()
    .or(z.literal("")),
  position: z.string().min(1, "Please select a position."),
  about: z.string().trim().max(2000, "Please keep this under 2000 characters.").optional().or(z.literal("")),
  resume: z
    .custom<FileList | undefined>()
    .refine((files) => !files || files.length === 0 || files[0].size <= MAX_RESUME_BYTES, {
      message: "Résumé must be 10 MB or smaller.",
    })
    .refine(
      (files) =>
        !files ||
        files.length === 0 ||
        RESUME_TYPES.includes(files[0].type) ||
        /\.(pdf|docx?)$/i.test(files[0].name),
      { message: "Please upload a PDF or Word document." },
    )
    .optional(),
});

export type CareerValues = z.infer<typeof careerSchema>;

export const cooperationSchema = z.object({
  name: nameField,
  company: z.string().trim().max(150, "Company name is too long.").optional().or(z.literal("")),
  email: emailField,
  phone: z
    .string()
    .trim()
    .max(32, "Phone number is too long.")
    .refine((v) => v === "" || /^[\d\s()+-]{6,}$/.test(v), {
      message: "Please enter a valid phone number.",
    })
    .optional()
    .or(z.literal("")),
  channel: z.string().min(1, "Please choose a cooperation channel."),
  message: z
    .string()
    .trim()
    .min(10, "Please describe your proposal — at least 10 characters.")
    .max(4000, "Message is too long."),
});

export type CooperationValues = z.infer<typeof cooperationSchema>;
