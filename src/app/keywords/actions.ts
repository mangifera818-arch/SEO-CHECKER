"use server";

import { exploreKeywords, ExploreKeywordsInput, ExploreKeywordsOutput } from "@/ai/flows/explore-keywords";
import { z } from "zod";

const formSchema = z.object({
  topic: z.string().min(2, "Topic must be at least 2 characters long."),
});

export type FormState = {
  message: string;
  data?: ExploreKeywordsOutput;
  errors?: {
    topic?: string[];
    _form?: string[];
  };
};

export async function exploreKeywordsAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    topic: formData.get("topic"),
  });

  if (!validatedFields.success) {
    return {
      message: "Validation failed. Please check the fields.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const input: ExploreKeywordsInput = validatedFields.data;
    const result = await exploreKeywords(input);
    return { message: "Successfully explored keywords.", data: result };
  } catch (error: any) {
    console.error(error);
    return {
      message: "An unexpected error occurred while exploring keywords.",
      errors: { _form: [error.message || "Failed to explore keywords. Please try again later."] },
    };
  }
}
