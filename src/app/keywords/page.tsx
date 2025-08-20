"use client";

import React, { useEffect, useRef, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, List, Loader2, Sparkles } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { exploreKeywordsAction, FormState } from "./actions";
import type { ExploreKeywordsOutput } from "@/ai/flows/explore-keywords";

const formSchema = z.object({
  topic: z.string().min(2, "Please enter at least 2 characters."),
});

type KeywordSuggestion = ExploreKeywordsOutput["suggestions"][0];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Searching...
        </>
      ) : (
        <>
          <Search className="mr-2 h-4 w-4" /> Search
        </>
      )}
    </Button>
  );
}

export default function KeywordsPage() {
  const { toast } = useToast();
  const [suggestions, setSuggestions] = React.useState<KeywordSuggestion[]>([]);
  const { pending } = useFormStatus();

  const initialState: FormState = { message: "" };
  const [state, formAction] = useActionState(exploreKeywordsAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
    },
  });

  useEffect(() => {
    if (state.message) {
      if (state.data?.suggestions) {
        setSuggestions(state.data.suggestions);
        form.reset();
      } else if (state.errors) {
        toast({
          title: "Error",
          description: state.errors._form?.[0] || state.errors.topic?.[0] || "An error occurred.",
          variant: "destructive",
        });
      }
    }
  }, [state, toast, form]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Keyword Explorer</CardTitle>
          <CardDescription>
            Discover new keywords and analyze their search volume.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              ref={formRef}
              action={formAction}
              className="flex w-full max-w-lg items-start space-x-2"
            >
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="Enter a topic or keyword..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <SubmitButton />
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Suggested Keywords</CardTitle>
        </CardHeader>
        <CardContent>
          {pending && suggestions.length === 0 ? (
            <div className="text-center text-muted-foreground">
              <Loader2 className="mx-auto h-12 w-12 animate-spin" />
              <p className="mt-4">Searching for keywords...</p>
            </div>
          ) : suggestions.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Keyword</TableHead>
                  <TableHead>Search Volume</TableHead>
                  <TableHead>Difficulty</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suggestions.map((item) => (
                  <TableRow key={item.keyword}>
                    <TableCell className="font-medium">{item.keyword}</TableCell>
                    <TableCell>{item.volume}</TableCell>
                    <TableCell>{item.difficulty}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <List className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
             <div className="text-center text-muted-foreground p-8 border-dashed border rounded-md">
              <Sparkles className="mx-auto h-12 w-12" />
              <p className="mt-4">Enter a topic to find keyword suggestions.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
