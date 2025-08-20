import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardCheck } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function AuditPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Channel Health Audit</CardTitle>
          <p className="text-muted-foreground">
            Get a comprehensive health check for your YouTube channel.
          </p>
        </CardHeader>
        <CardContent>
          <Button>
            <ClipboardCheck className="mr-2 h-4 w-4" /> Start Audit
          </Button>
        </CardContent>
      </Card>
      <Card className="flex min-h-[400px] items-center justify-center border-dashed">
        <div className="w-full max-w-md text-center text-muted-foreground">
          <ClipboardCheck className="mx-auto h-12 w-12" />
          <h2 className="mt-4 text-xl font-semibold">Ready to audit your channel</h2>
          <p className="mt-2 mb-4">Click the button to begin the audit process.</p>
          <Progress value={0} className="w-full" />
        </div>
      </Card>
    </div>
  );
}
