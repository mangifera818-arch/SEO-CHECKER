"use server";

import { generateSeoElements, GenerateSeoElementsInput, GenerateSeoElementsOutput } from "@/ai/flows/generate-seo-elements";
import { z } from "zod";

const formSchema = z.object({
  topicKeywords: z.string().min(3, "Topic keywords must be at least 3 characters long."),
  targetAudience: z.string().min(3, "Target audience must be at least 3 characters long."),
});

export type FormState = {
  message: string;
  data?: GenerateSeoElementsOutput;
  errors?: {
    topicKeywords?: string[];
    targetAudience?: string[];
    _form?: string[];
  };
};

export async function generateAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    topicKeywords: formData.get("topicKeywords"),
    targetAudience: formData.get("targetAudience"),
  });

  if (!validatedFields.success) {
    return {
      message: "Validation failed. Please check the fields.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const input: GenerateSeoElementsInput = validatedFields.data;
    const result = await generateSeoElements(input);
    return { message: "Successfully generated SEO elements.", data: result };
  } catch (error) {
    console.error(error);
    return {
      message: "An unexpected error occurred.",
      errors: { _form: ["Failed to generate SEO elements. Please try again later."] },
    };
  }
}
