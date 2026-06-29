"use server";

import { contactFormSchema } from "@/schemas/contact";
import { sendContactEmail } from "@/lib/email";

interface ActionResult {
  success: boolean;
  error?: string;
}

export async function submitContactForm(
  formData: unknown
): Promise<ActionResult> {
  const parsed = contactFormSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Validation failed",
    };
  }

  try {
    await sendContactEmail(parsed.data);
    return { success: true };
  } catch (err) {
    console.error("Email send failed:", err);
    return {
      success: false,
      error: "Failed to send your message. Please email us directly at hello@aurasense.in",
    };
  }
}
