"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { AnalyzeYoutubeContentOutput } from "@/ai/flows/analyze-youtube-content";

interface ChannelAnalysisResultProps {
  data: Extract<AnalyzeYoutubeContentOutput, { type: 'channel' }>;
}

export default function ChannelAnalysisResult({ data }: ChannelAnalysisResultProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Channel: {data.channelName}</CardTitle>
          <CardDescription>Niche: {data.contentNiche}</CardDescription>
        </CardHeader>
        <CardContent>
          <h3 className="mb-2 text-lg font-semibold">Channel Description</h3>
          <p className="text-sm text-muted-foreground whitespace-pre-wrap">{data.description}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
            <CardTitle>Expert SEO Analysis</CardTitle>
            <CardDescription>AI-powered feedback on the channel's strategy.</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm whitespace-pre-wrap">{data.seoAnalysis}</p>
        </CardContent>
      </Card>
    </div>
  );
}
