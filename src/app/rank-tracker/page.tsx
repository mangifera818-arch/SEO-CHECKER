import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, ArrowUp, ArrowDown } from "lucide-react";

const trackedKeywords = [
  { keyword: "Next.js 14 tutorial", rank: 5, change: 2, trend: "up" },
  { keyword: "React state management", rank: 12, change: -1, trend: "down" },
  { keyword: "ShadCN UI guide", rank: 8, change: 0, trend: "stable" },
  { keyword: "Genkit AI tutorial", rank: 3, change: 5, trend: "up" },
];

export default function RankTrackerPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Track a New Keyword</CardTitle>
          <CardDescription>Enter a keyword to start tracking its rank on YouTube.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex w-full max-w-lg items-center space-x-2">
            <Input type="text" placeholder="Enter keyword..." />
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Keyword
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Tracked Keywords</CardTitle>
          <CardDescription>Your current keyword rankings and their trends.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Keyword</TableHead>
                <TableHead>Current Rank</TableHead>
                <TableHead>Change (7 days)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {trackedKeywords.map((item) => (
                <TableRow key={item.keyword}>
                  <TableCell className="font-medium">{item.keyword}</TableCell>
                  <TableCell>{item.rank}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      {item.trend === 'up' && <ArrowUp className="h-4 w-4 text-green-500 mr-1" />}
                      {item.trend === 'down' && <ArrowDown className="h-4 w-4 text-red-500 mr-1" />}
                      {Math.abs(item.change)}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
