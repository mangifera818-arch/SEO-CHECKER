import { Card } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <Card className="flex h-[400px] items-center justify-center border-dashed">
      <div className="text-center text-muted-foreground">
        <Settings className="mx-auto h-12 w-12" />
        <h2 className="mt-4 text-2xl font-semibold">Settings</h2>
        <p className="mt-2">This feature is coming soon.</p>
      </div>
    </Card>
  );
}
