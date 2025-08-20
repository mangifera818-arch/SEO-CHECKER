"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { CheckCircle, AlertTriangle, BarChart, List, Sparkles, Target,ThumbsUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import type { PerformChannelAuditOutput } from "@/ai/flows/perform-channel-audit";

interface ChannelAuditResultProps {
  data: PerformChannelAuditOutput;
}

const SectionCard = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
    <Card>
        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
            {icon}
            <CardTitle className="text-xl">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            {children}
        </CardContent>
    </Card>
)

export default function ChannelAuditResult({ data }: ChannelAuditResultProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 50) return "text-yellow-500";
    return "text-red-500";
  };
  
  const getProgressColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 50) return "bg-yellow-500";
    return "bg-red-500";
  }

  return (
    <div className="w-full space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Overall Channel Health</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <div className={`text-6xl font-bold ${getScoreColor(data.healthScore)}`}>
                    {data.healthScore}
                </div>
                 <p className="text-muted-foreground mb-4">out of 100</p>
                <Progress value={data.healthScore} indicatorClassName={getProgressColor(data.healthScore)} />
            </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             <SectionCard icon={<Sparkles className="h-6 w-6 text-primary" />} title="Content Analysis">
                <div className="space-y-4 text-sm">
                    <p><strong>Consistency:</strong> {data.contentAnalysis.consistency}</p>
                    <p><strong>Video Titles:</strong> {data.contentAnalysis.videoTitles}</p>
                    <p><strong>Thumbnails:</strong> {data.contentAnalysis.thumbnails}</p>
                </div>
            </SectionCard>
             <SectionCard icon={<BarChart className="h-6 w-6 text-primary" />} title="SEO Analysis">
                <div className="space-y-4 text-sm">
                    <p><strong>Keyword Usage:</strong> {data.seoAnalysis.keywordUsage}</p>
                    <p><strong>Descriptions:</strong> {data.seoAnalysis.descriptionQuality}</p>
                    <p><strong>Tags:</strong> {data.seoAnalysis.tagUsage}</p>
                </div>
            </SectionCard>
             <SectionCard icon={<ThumbsUp className="h-6 w-6 text-primary" />} title="Audience Engagement">
                <div className="space-y-4 text-sm">
                    <p><strong>Community:</strong> {data.audienceEngagement.communityInteraction}</p>
                    <p><strong>Calls to Action:</strong> {data.audienceEngagement.ctaEffectiveness}</p>
                </div>
            </SectionCard>
        </div>

        <SectionCard icon={<List className="h-6 w-6 text-primary" />} title="Actionable Recommendations">
            <ul className="space-y-3">
                {data.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start gap-3">
                       <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                        <span>{rec}</span>
                    </li>
                ))}
            </ul>
        </SectionCard>

    </div>
  );
}
