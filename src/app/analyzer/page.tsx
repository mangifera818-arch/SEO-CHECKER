import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Youtube, Search } from "lucide-react";

export default function AnalyzerPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Video & Channel Analyzer</CardTitle>
          <p className="text-muted-foreground">
            Enter a YouTube video URL or Channel ID to get detailed analytics.
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex w-full max-w-lg items-center space-x-2">
            <Input
              type="text"
              placeholder="Enter YouTube Video URL or Channel ID..."
            />
            <Button type="submit">
              <Search className="mr-2 h-4 w-4" /> Analyze
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card className="flex min-h-[400px] items-center justify-center border-dashed">
        <div className="text-center text-muted-foreground">
          <Youtube className="mx-auto h-12 w-12" />
          <p className="mt-4">Analysis results will be displayed here.</p>
        </div>
      </Card>
    </div>
  );
}
