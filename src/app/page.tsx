import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LineChart, Search, ClipboardCheck } from "lucide-react";

const metrics = [
  {
    title: "Tracked Keywords",
    value: "3 / 5",
    icon: Search,
    description: "Your ranking in search results.",
  },
  {
    title: "Avg. Rank Change",
    value: "+1.2",
    icon: LineChart,
    description: "Average change in last 7 days.",
  },
  {
    title: "Channel Audits",
    value: "1 / 1",
    icon: ClipboardCheck,
    description: "Comprehensive channel reviews.",
  },
];

export default function DashboardPage() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
            <metric.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
            <p className="text-xs text-muted-foreground">{metric.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
