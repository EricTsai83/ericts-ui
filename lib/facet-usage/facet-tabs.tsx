import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function SessionTabs() {
  return (
    <Card className="w-full max-w-xs gap-3">
      <CardHeader>
        <CardTitle>Night drive</CardTitle>
      </CardHeader>
      <Tabs defaultValue="takes" className="gap-3">
        <TabsList aria-label="Night drive" className="mx-4 w-auto">
          <TabsTrigger value="takes">Takes</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
        <CardContent className="h-19">
          <TabsContent value="takes">
            <ul className="grid gap-2">
              {takes.map((take) => (
                <li key={take.name} className="flex justify-between gap-4">
                  <span className="font-medium">{take.name}</span>
                  <span className="font-mono text-muted-foreground">{take.length}</span>
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="notes">Bring the vocal up in the second chorus. — Maya</TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  );
}

const takes = [
  { name: "Take 7", length: "3:42" },
  { name: "Take 6", length: "3:39" },
  { name: "Take 5", length: "0:48" },
];
