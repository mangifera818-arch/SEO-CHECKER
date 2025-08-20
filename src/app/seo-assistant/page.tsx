"use client";

import React, { useEffect, useRef, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles } from "lucide-react";
import SeoPreview from "@/components/seo-preview";
import { generateAction, FormState } from "./actions";
import { useToast } from "@/hooks/use-toast";
import type { GenerateSeoElementsOutput } from "@/ai/flows/generate-seo-elements";

const formSchema = z.object({
  topicKeywords: z.string().min(3, "Please enter at least 3 characters.").max(200),
  targetAudience: z.string().min(3, "Please enter at least 3 characters.").max(200),
});

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate SEO Elements
        </>
      )}
    </Button>
  );
}

export default function SeoAssistantPage() {
  const { toast } = useToast();
  const [seoResult, setSeoResult] = React.useState<GenerateSeoElementsOutput | null>(null);

  const initialState: FormState = { message: "" };
  const [state, formAction] = useActionState(generateAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topicKeywords: "",
      targetAudience: "",
    },
  });

  useEffect(() => {
    if (state.message) {
      if (state.data) {
        toast({
          title: "Success!",
          description: state.message,
        });
        setSeoResult(state.data);
        form.reset();
      } else if (state.errors) {
        toast({
          title: "Error",
          description: state.message,
          variant: "destructive",
        });
        if (state.errors.topicKeywords) form.setError("topicKeywords", { message: state.errors.topicKeywords[0] });
        if (state.errors.targetAudience) form.setError("targetAudience", { message: state.errors.targetAudience[0] });
      }
    }
  }, [state, toast, form]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>AI SEO Assistant</CardTitle>
          <p className="text-sm text-muted-foreground">
            Provide your video topic and target audience, and let our AI generate optimized titles, descriptions, and more.
          </p>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              ref={formRef}
              action={formAction}
              onSubmit={form.handleSubmit(() => formAction(new FormData(formRef.current!)))}
              className="space-y-6"
            >
              <FormField
                control={form.control}
                name="topicKeywords"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic Keywords</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Next.js 14 tutorial', 'React state management'"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Enter comma-separated keywords that describe your video's topic.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="targetAudience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Audience</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Beginner web developers', 'Experienced React programmers'"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe who your video is for.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <SubmitButton />
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">SEO Preview</h2>
        {seoResult ? (
          <SeoPreview data={seoResult} />
        ) : (
          <Card className="flex h-[400px] items-center justify-center border-dashed">
            <div className="text-center text-muted-foreground">
              <Sparkles className="mx-auto h-12 w-12" />
              <p className="mt-4">Your generated SEO elements will appear here.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
