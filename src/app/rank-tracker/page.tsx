"use client";

import React, { useEffect, useRef, useState, useActionState } from "react";
import { useFormStatus, useFormState as useActionFormState } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { PlusCircle, ArrowUp, ArrowDown, Loader2, LineChart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { trackKeywordAction, FormState } from "./actions";
import type { TrackKeywordRankOutput } from "@/ai/flows/track-keyword-rank";

const formSchema = z.object({
  keyword: z.string().min(2, "Please enter at least 2 characters."),
});

type TrackedKeyword = TrackKeywordRankOutput & { id: number };

const initialKeywords: TrackedKeyword[] = [];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Tracking...
        </>
      ) : (
        <>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Keyword
        </>
      )}
    </Button>
  );
}

export default function RankTrackerPage() {
  const { toast } = useToast();
  const [trackedKeywords, setTrackedKeywords] = useState<TrackedKeyword[]>(initialKeywords);
  const [youtubeChannelId, setYoutubeChannelId] = useState("UC1234567890ABCDEFGHIJKL"); // Default or fetched from user settings
  const { pending } = useFormStatus();

  const initialState: FormState = { message: "" };
  const [state, formAction] = useActionState(trackKeywordAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      keyword: "",
    },
  });

  useEffect(() => {
    if (state.message) {
      if (state.data) {
        if (trackedKeywords.some(kw => kw.keyword.toLowerCase() === state.data!.keyword.toLowerCase())) {
           toast({
            title: "Already Tracked",
            description: `You are already tracking "${state.data.keyword}".`,
            variant: "default",
          });
          return;
        }

        toast({
          title: "Success!",
          description: `Started tracking "${state.data.keyword}".`,
        });

        const newKeyword: TrackedKeyword = { ...state.data, id: Date.now() };
        setTrackedKeywords(prev => [newKeyword, ...prev]);
        form.reset();
      } else if (state.errors) {
        toast({
          title: "Error",
          description: state.errors._form?.[0] || state.errors.keyword?.[0] || state.errors.youtubeChannelId?.[0] || "An error occurred.",
          variant: "destructive",
        });
      }
    }
  }, [state, toast, form, trackedKeywords]);
  
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Track a New Keyword</CardTitle>
          <CardDescription>Enter a keyword to start tracking its rank on YouTube.</CardDescription>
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
                name="keyword"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input placeholder="Enter keyword..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <input type="hidden" name="youtubeChannelId" value={youtubeChannelId} />
              <SubmitButton />
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Tracked Keywords</CardTitle>
          <CardDescription>Your current keyword rankings and their trends.</CardDescription>
        </CardHeader>
        <CardContent>
        {pending && trackedKeywords.length === 0 ? (
            <div className="text-center text-muted-foreground p-8">
              <Loader2 className="mx-auto h-12 w-12 animate-spin" />
              <p className="mt-4">Tracking your first keyword...</p>
            </div>
          ) : trackedKeywords.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Keyword</TableHead>
                <TableHead>Current Rank</TableHead>
                <TableHead>Change (7 days)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {trackedKeywords.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.keyword}</TableCell>
                  <TableCell>{item.rank > 0 ? item.rank : 'Unranked'}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      {item.change > 0 && <ArrowUp className="h-4 w-4 text-green-500 mr-1" />}
                      {item.change < 0 && <ArrowDown className="h-4 w-4 text-red-500 mr-1" />}
                      {Math.abs(item.change)}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
           ) : (
            <div className="text-center text-muted-foreground p-8 border-dashed border rounded-md">
             <LineChart className="mx-auto h-12 w-12" />
             <p className="mt-4">Add a keyword to start tracking its rank.</p>
           </div>
         )}
        </CardContent>
      </Card>
    </div>
  );
}
