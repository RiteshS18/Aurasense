import { z } from "zod";

export const contactFormSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(100, "First name too long"),
  lastName: z.string().max(100, "Last name too long").optional().or(z.literal("")),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().max(30, "Phone number too long").optional().or(z.literal("")),
  message: z
    .string()
    .min(5, "Please enter your message")
    .max(3000, "Message too long"),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;
