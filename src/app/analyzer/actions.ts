"use server";

import {
  analyzeYoutubeContent,
  AnalyzeYoutubeContentInput,
  AnalyzeYoutubeContentOutput,
} from "@/ai/flows/analyze-youtube-content";
import { z } from "zod";

const formSchema = z.object({
  source: z.string().url("Please enter a valid YouTube URL."),
});

export type FormState = {
  message: string;
  data?: AnalyzeYoutubeContentOutput;
  errors?: {
    source?: string[];
    _form?: string[];
  };
};

export async function analyzeAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    source: formData.get("source"),
  });

  if (!validatedFields.success) {
    return {
      message: "Validation failed. Please check the URL.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const input: AnalyzeYoutubeContentInput = validatedFields.data;
    const result = await analyzeYoutubeContent(input);
    return { message: "Analysis successful.", data: result };
  } catch (error) {
    console.error("Error in analyzeAction:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred.";
    return {
      message: "An unexpected error occurred during analysis.",
      errors: {
        _form: [
          "Failed to analyze the content. Please try again later.",
          `Details: ${errorMessage}`,
        ],
      },
    };
  }
}
