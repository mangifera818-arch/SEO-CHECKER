"use client";

import React, { useEffect, useState, useActionState, useRef } from "react";
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { auditAction, FormState } from "./actions";
import ChannelAuditResult from "@/components/channel-audit-result";
import type { PerformChannelAuditOutput } from "@/ai/flows/perform-channel-audit";

function SubmitButton() {
    const { pending } = useFormStatus();

    useEffect(() => {
        if (pending) {
            // This is a workaround to trigger the parent component's state update
            // when the form submission starts.
            const event = new CustomEvent('audit-start');
            window.dispatchEvent(event);
        }
    }, [pending]);

    return (
        <Button type="submit" disabled={pending}>
            {pending ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Auditing...
                </>
            ) : (
                <>
                    <ClipboardCheck className="mr-2 h-4 w-4" /> Start Audit
                </>
            )}
        </Button>
    )
}

export default function AuditPage() {
  const { toast } = useToast();
  const [youtubeChannelId, setYoutubeChannelId] = useState("UC1234567890ABCDEFGHIJKL"); // Default or fetched from user settings
  const [isAuditing, setIsAuditing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [auditResult, setAuditResult] = useState<PerformChannelAuditOutput | null>(null);

  const initialState: FormState = { message: "" };
  const [state, formAction] = useActionState(auditAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  
  useEffect(() => {
    const handleAuditStart = () => setIsAuditing(true);
    window.addEventListener('audit-start', handleAuditStart);
    return () => window.removeEventListener('audit-start', handleAuditStart);
  }, []);

  useEffect(() => {
    let progressInterval: NodeJS.Timeout;
    if (isAuditing) {
      setProgress(0);
      setAuditResult(null);
      progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 95) {
            clearInterval(progressInterval);
            return 95;
          }
          return prev + 5;
        });
      }, 500);
    }
    return () => clearInterval(progressInterval);
  }, [isAuditing]);

  useEffect(() => {
    if (state.message) {
      setIsAuditing(false);
      setProgress(100);

      if (state.data) {
        toast({
          title: "Audit Complete!",
          description: "Your channel health audit is ready.",
        });
        setAuditResult(state.data);
      } else if (state.errors) {
        toast({
          title: "Audit Failed",
          description: state.errors._form?.[0] || state.errors.youtubeChannelId?.[0] || "An error occurred.",
          variant: "destructive",
        });
        setProgress(0);
        setIsAuditing(false);
      }
    }
  }, [state, toast]);


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Channel Health Audit</CardTitle>
          <CardDescription>
            Get a comprehensive health check for your YouTube channel.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction}>
            <input type="hidden" name="youtubeChannelId" value={youtubeChannelId} />
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      {isAuditing || auditResult ? (
         <Card>
           <CardHeader>
             <CardTitle>{auditResult ? "Audit Result" : "Audit in Progress"}</CardTitle>
           </CardHeader>
           <CardContent className="flex min-h-[400px] flex-col items-center justify-center space-y-4">
             {auditResult ? (
                <ChannelAuditResult data={auditResult} />
             ) : (
                <>
                    <div className="w-full max-w-md text-center text-muted-foreground">
                        <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                        <h2 className="mt-4 text-xl font-semibold">Analyzing your channel...</h2>
                        <p className="mt-2 mb-4">This may take a moment. We're checking everything.</p>
                        <Progress value={progress} className="w-full" />
                    </div>
                </>
             )}
           </CardContent>
         </Card>
      ) : (
        <Card className="flex min-h-[400px] items-center justify-center border-dashed">
          <div className="text-center text-muted-foreground">
            <ClipboardCheck className="mx-auto h-12 w-12" />
            <h2 className="mt-4 text-xl font-semibold">Ready to audit your channel</h2>
            <p className="mt-2 mb-4">Click the "Start Audit" button to begin.</p>
          </div>
        </Card>
      )}
    </div>
  );
}
