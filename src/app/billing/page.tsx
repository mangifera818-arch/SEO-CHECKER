import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const features = [
  "AI SEO Assistant",
  "Video Analyzer",
  "Channel Health Audit",
  "Rank Tracker",
  "Keyword Explorer",
];

export default function BillingPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Your Current Plan</CardTitle>
          <CardDescription>You are currently on the Free Plan.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="rounded-lg border bg-secondary/50 p-4">
                <h3 className="text-2xl font-bold">Free</h3>
                <p className="text-muted-foreground">$0/month</p>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
                {features.slice(0,2).map((feature) => (
                    <li key={feature} className="flex items-center">
                        <Check className="mr-2 h-4 w-4 text-primary" />
                        {feature} (Limited)
                    </li>
                ))}
                 {features.slice(2).map((feature) => (
                    <li key={feature} className="flex items-center">
                        <Check className="mr-2 h-4 w-4 text-muted" />
                        {feature} (Pro Only)
                    </li>
                ))}
            </ul>
        </CardContent>
        <CardFooter>
            <Button disabled>Your Current Plan</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Upgrade to Pro</CardTitle>
          <CardDescription>Unlock all features and get unlimited access.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
             <div className="rounded-lg border p-4">
                <h3 className="text-2xl font-bold">Pro</h3>
                <p className="text-muted-foreground">$29/month</p>
            </div>
             <ul className="space-y-2 text-sm text-muted-foreground">
                {features.map((feature) => (
                    <li key={feature} className="flex items-center">
                        <Check className="mr-2 h-4 w-4 text-primary" />
                        {feature} (Unlimited)
                    </li>
                ))}
            </ul>
        </CardContent>
        <CardFooter>
            <Button>Upgrade to Pro</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
