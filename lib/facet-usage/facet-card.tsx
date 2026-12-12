import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SessionCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Night drive</CardTitle>
        <CardDescription>12 takes · edited 2 hours ago</CardDescription>
        <CardAction>
          <Badge variant="secondary">Mixing</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-3 gap-2">
          {Object.entries(details).map(([term, value]) => (
            <div key={term} className="grid gap-0.5">
              <dt className="text-xs text-muted-foreground">{term}</dt>
              <dd className="font-mono tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
      <CardFooter>
        <Button size="sm">Open session</Button>
      </CardFooter>
    </Card>
  );
}

const details = { Tempo: "92 BPM", Key: "F minor", Rate: "48 kHz" };
