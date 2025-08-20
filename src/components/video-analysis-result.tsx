"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { AnalyzeYoutubeContentOutput } from "@/ai/flows/analyze-youtube-content";

interface VideoAnalysisResultProps {
  data: Extract<AnalyzeYoutubeContentOutput, { type: 'video' }>;
}

export default function VideoAnalysisResult({ data }: VideoAnalysisResultProps) {
  return (
    <div className="space-y-6">
       <Card>
        <CardHeader>
          <CardTitle>{data.title}</CardTitle>
        </CardHeader>
        <CardContent>
            <h3 className="mb-2 text-lg font-semibold">Video Description</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{data.description}</p>
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
            <CardTitle>Expert SEO Analysis</CardTitle>
            <CardDescription>AI-powered feedback to improve this video's ranking.</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm whitespace-pre-wrap">{data.seoAnalysis}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recommended Keywords</CardTitle>
          <CardDescription>Use these keywords to improve discoverability.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {data.bestKeywords.map((keyword, index) => (
              <Badge key={index} variant="secondary">
                {keyword}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
