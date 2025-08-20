import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, List } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


const suggestedKeywords = [
    { keyword: 'next.js tutorial', volume: '12.1K', difficulty: 'Medium' },
    { keyword: 'react hooks explained', volume: '8.5K', difficulty: 'Easy' },
    { keyword: 'tailwind css for beginners', volume: '15K', difficulty: 'Easy' },
    { keyword: 'typescript guide', volume: '9.8K', difficulty: 'Medium' },
];

export default function KeywordsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Keyword Explorer</CardTitle>
          <p className="text-muted-foreground">
            Discover new keywords and analyze their search volume.
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex w-full max-w-lg items-center space-x-2">
            <Input
              type="text"
              placeholder="Enter a topic or keyword..."
            />
            <Button type="submit">
              <Search className="mr-2 h-4 w-4" /> Search
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card>
          <CardHeader>
              <CardTitle>Suggested Keywords</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Keyword</TableHead>
                        <TableHead>Search Volume</TableHead>
                        <TableHead>Difficulty</TableHead>
                        <TableHead></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {suggestedKeywords.map((item) => (
                        <TableRow key={item.keyword}>
                            <TableCell className="font-medium">{item.keyword}</TableCell>
                            <TableCell>{item.volume}</TableCell>
                            <TableCell>{item.difficulty}</TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon"><List className="h-4 w-4" /></Button>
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
