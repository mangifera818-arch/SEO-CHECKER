"use client";

import React, { useEffect, useRef, useActionState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Youtube, Search, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { analyzeAction, FormState } from "./actions";
import type { AnalyzeYoutubeContentOutput } from "@/ai/flows/analyze-youtube-content";
import VideoAnalysisResult from "@/components/video-analysis-result";
import ChannelAnalysisResult from "@/components/channel-analysis-result";

const formSchema = z.object({
  source: z.string().url("Please enter a valid URL."),
});

function SubmitButton({ isPending }: { isPending: boolean }) {
  return (
    <Button type="submit" disabled={isPending}>
      {isPending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Search className="mr-2 h-4 w-4" /> Analyze
        </>
      )}
    </Button>
  );
}

export default function AnalyzerPage() {
  const { toast } = useToast();
  const [analysisResult, setAnalysisResult] =
    React.useState<AnalyzeYoutubeContentOutput | null>(null);
  const [isPending, startTransition] = useTransition();

  const initialState: FormState = { message: "" };
  const [state, formAction] = useActionState(analyzeAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      source: "",
    },
  });

  useEffect(() => {
    if (state.message) {
      if (state.data) {
        toast({
          title: "Success!",
          description: state.message,
        });
        setAnalysisResult(state.data);
        form.reset();
      } else if (state.errors) {
        const title = state.message.startsWith("Validation")
          ? "Validation Error"
          : "Error";
        const description =
          state.errors._form?.[0] ||
          state.errors.source?.[0] ||
          state.message;

        toast({
          title: title,
          description: description,
          variant: "destructive",
        });

        if (state.errors.source) {
          form.setError("source", { message: state.errors.source[0] });
        }
      }
    }
  }, [state, toast, form]);

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    const formData = new FormData();
    formData.append("source", data.source);
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Video & Channel Analyzer</CardTitle>
          <p className="text-muted-foreground">
            Enter a YouTube video or channel URL to get detailed analytics.
          </p>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              ref={formRef}
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex w-full max-w-lg items-start space-x-2"
            >
              <FormField
                control={form.control}
                name="source"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel className="sr-only">YouTube URL</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter YouTube Video or Channel URL..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <SubmitButton isPending={isPending} />
            </form>
          </Form>
        </CardContent>
      </Card>

      {isPending && (
        <Card className="flex min-h-[400px] items-center justify-center border-dashed">
          <div className="text-center text-muted-foreground">
            <Loader2 className="mx-auto h-12 w-12 animate-spin" />
            <p className="mt-4">Analyzing content... Please wait.</p>
          </div>
        </Card>
      )}

      {!isPending && analysisResult && (
        analysisResult.type === 'video' ? (
          <VideoAnalysisResult data={analysisResult} />
        ) : (
          <ChannelAnalysisResult data={analysisResult} />
        )
      )}

      {!isPending && !analysisResult && (
        <Card className="flex min-h-[400px] items-center justify-center border-dashed">
          <div className="text-center text-muted-foreground">
            <Youtube className="mx-auto h-12 w-12" />
            <p className="mt-4">Analysis results will be displayed here.</p>
          </div>
        </Card>
      )}
    </div>
  );
}
