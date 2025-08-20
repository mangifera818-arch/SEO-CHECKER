"use server";

import { trackKeywordRank, TrackKeywordRankInput, TrackKeywordRankOutput } from "@/ai/flows/track-keyword-rank";
import { z } from "zod";

const formSchema = z.object({
  keyword: z.string().min(2, "Keyword must be at least 2 characters long."),
  youtubeChannelId: z.string().min(3, "YouTube Channel ID must be provided in settings."),
});

export type FormState = {
  message: string;
  data?: TrackKeywordRankOutput;
  errors?: {
    keyword?: string[];
    youtubeChannelId?: string[];
    _form?: string[];
  };
};

export async function trackKeywordAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    keyword: formData.get("keyword"),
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
      errors: { youtubeChannelId: ["Please provide a valid YouTube Channel ID in the settings page."] },
    };
  }

  try {
    const input: TrackKeywordRankInput = validatedFields.data;
    const result = await trackKeywordRank(input);
    return { message: "Successfully tracked keyword.", data: result };
  } catch (error: any) {
    console.error(error);
    return {
      message: "An unexpected error occurred.",
      errors: { _form: [error.message || "Failed to track keyword. Please try again later."] },
    };
  }
}
