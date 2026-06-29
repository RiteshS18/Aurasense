import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name too long"),
  company: z
    .string()
    .min(1, "Company name is required")
    .max(200, "Company name too long"),
  email: z.string().email("Please enter a valid email address"),
  industry: z.string().min(1, "Please select your industry"),
  message: z
    .string()
    .min(20, "Please describe your problem in at least 20 characters")
    .max(2000, "Message too long"),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;
