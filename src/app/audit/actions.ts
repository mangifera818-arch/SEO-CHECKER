"use server";

import {
  performChannelAudit,
  PerformChannelAuditInput,
  PerformChannelAuditOutput,
} from "@/ai/flows/perform-channel-audit";
import { z } from "zod";

const formSchema = z.object({
  youtubeChannelId: z
    .string()
    .min(3, "YouTube Channel ID must be provided in settings."),
});

export type FormState = {
  message: string;
  data?: PerformChannelAuditOutput;
  errors?: {
    youtubeChannelId?: string[];
    _form?: string[];
  };
};

export async function auditAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    youtubeChannelId: formData.get("youtubeChannelId"),
  });

  if (!validatedFields.success) {
    return {
      message: "Validation failed. Please check the fields.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  if (!validatedFields.data.youtubeChannelId.startsWith("UC")) {
    return {
      message: "Invalid YouTube Channel ID.",
      errors: {
        youtubeChannelId: [
          "Please provide a valid YouTube Channel ID in the settings page.",
        ],
      },
    };
  }

  try {
    const input: PerformChannelAuditInput = validatedFields.data;
    const result = await performChannelAudit(input);
    return { message: "Successfully audited channel.", data: result };
  } catch (error: any) {
    console.error(error);
    const errorMessage = error.message || "An unexpected error occurred during the audit.";
    return {
      message: "An unexpected error occurred.",
      errors: { _form: [errorMessage] },
    };
  }
}
