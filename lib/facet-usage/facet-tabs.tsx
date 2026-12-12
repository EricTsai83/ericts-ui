import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function SessionTabs() {
  return (
    <Card className="w-full max-w-xs gap-3">
      <CardHeader>
        <CardTitle>Night drive</CardTitle>
        <CardDescription>Session · 3 takes</CardDescription>
      </CardHeader>
      <Tabs defaultValue="takes" className="gap-3">
        <TabsList aria-label="Night drive" className="mx-4 w-auto">
          <TabsTrigger value="takes">Takes</TabsTrigger>
          <TabsTrigger value="mix">Mix</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
        <CardContent className="h-19">
          <TabsContent value="takes">Take 7 · Take 6 · Take 5</TabsContent>
          <TabsContent value="mix">-14 LUFS · -1.0 dBTP · bounced 2h ago</TabsContent>
          <TabsContent value="notes">Bring the vocal up in the second chorus. — Maya</TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  );
}
