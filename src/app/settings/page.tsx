import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
       <Card>
        <CardHeader>
          <CardTitle>Account Settings</CardTitle>
          <CardDescription>Manage your account information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           <div className="space-y-2">
            <Label htmlFor="youtube-channel">YouTube Channel ID</Label>
            <Input id="youtube-channel" placeholder="UC..." defaultValue="UC1234567890ABCDEFGHIJKL" />
            <p className="text-sm text-muted-foreground">Your primary YouTube channel for analysis.</p>
          </div>
           <Button>Save Changes</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Configure how you receive notifications.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="email-notifications">Email Notifications</Label>
            <Switch id="email-notifications" defaultChecked />
          </div>
           <p className="text-sm text-muted-foreground -mt-2">
              Receive email updates about your tracked keywords and channel audits.
            </p>
          <Separator />
           <div className="flex items-center justify-between">
            <Label htmlFor="inapp-notifications">In-App Notifications</Label>
            <Switch id="inapp-notifications" defaultChecked />
          </div>
           <p className="text-sm text-muted-foreground -mt-2">
             Display notifications directly within the application.
            </p>
        </CardContent>
        <CardContent>
             <Button>Save Preferences</Button>
        </CardContent>
      </Card>
    </div>
  );
}
