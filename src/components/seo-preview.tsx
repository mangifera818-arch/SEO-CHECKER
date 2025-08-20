"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import type { GenerateSeoElementsOutput } from "@/ai/flows/generate-seo-elements";

interface SeoPreviewProps {
  data: GenerateSeoElementsOutput;
}

const CopyButton = ({ textToCopy }: { textToCopy: string }) => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      toast({ description: "Copied to clipboard!" });
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleCopy}>
      {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
    </Button>
  );
};

export default function SeoPreview({ data }: SeoPreviewProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Title Options</CardTitle>
            <CopyButton textToCopy={data.titleOptions.join("\n")} />
          </div>
          <CardDescription>
            Choose one of these SEO-friendly titles for your video.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {data.titleOptions.map((title, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>Title Option {index + 1}</AccordionTrigger>
                <AccordionContent>{title}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
           <div className="flex items-center justify-between">
            <CardTitle>Video Description</CardTitle>
            <CopyButton textToCopy={data.description} />
          </div>
          <CardDescription>
            A compelling description with relevant hashtags.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap text-sm">{data.description}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
           <div className="flex items-center justify-between">
            <CardTitle>Keyword Tags</CardTitle>
            <CopyButton textToCopy={data.keywordTags} />
          </div>
          <CardDescription>
            Use these tags to improve your video's discoverability.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {data.keywordTags.split(",").map((tag, index) => (
              <Badge key={index} variant="secondary">
                {tag.trim()}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
           <div className="flex items-center justify-between">
            <CardTitle>Chapter Outline</CardTitle>
            <CopyButton textToCopy={data.chapterOutline} />
          </div>
          <CardDescription>
            A suggested chapter outline to structure your video content.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap text-sm">{data.chapterOutline}</p>
        </CardContent>
      </Card>
    </div>
  );
}
