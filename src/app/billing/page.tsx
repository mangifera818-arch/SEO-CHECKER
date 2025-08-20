
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { usePlan } from "@/context/PlanContext";
import { useToast } from "@/hooks/use-toast";

const features = [
  "AI SEO Assistant",
  "Rank Tracker",
  "Keyword Explorer",
];

export default function BillingPage() {
  const { plan, setPlan } = usePlan();
  const { toast } = useToast();

  const handleUpgrade = () => {
    setPlan("Pro");
    toast({
      title: "Upgrade Successful!",
      description: "You are now on the Pro plan.",
    });
  };

  const isPro = plan === "Pro";

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Your Current Plan</CardTitle>
          <CardDescription>You are currently on the {plan} Plan.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="rounded-lg border bg-secondary/50 p-4">
                <h3 className="text-2xl font-bold">Free</h3>
                <p className="text-muted-foreground">$0/month</p>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-primary" />
                    AI SEO Assistant (Limited)
                </li>
                 {features.slice(1).map((feature) => (
                    <li key={feature} className="flex items-center">
                        <Check className="mr-2 h-4 w-4 text-muted" />
                        {feature} (Pro Only)
                    </li>
                ))}
            </ul>
        </CardContent>
        <CardFooter>
            <Button disabled={!isPro}>Your Current Plan</Button>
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
            <Button onClick={handleUpgrade} disabled={isPro}>
                {isPro ? "You are on the Pro Plan" : "Upgrade to Pro"}
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
