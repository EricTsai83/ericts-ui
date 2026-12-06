import { Badge } from "@/registry/facet/ui/badge";
import { Button } from "@/registry/facet/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/facet/ui/card";

export default function Preview() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Recording settings</CardTitle>
        <CardDescription>Applied to every take from now on.</CardDescription>
        <CardAction>
          <Badge variant="secondary">Default</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-3 gap-2 text-sm">
          {[
            ["Rate", "48 kHz"],
            ["Depth", "24-bit"],
            ["Channels", "Mono"],
          ].map(([term, value]) => (
            <div key={term} className="grid gap-0.5">
              <dt className="text-xs text-muted-foreground">{term}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button size="sm" variant="ghost">
          Reset
        </Button>
        <Button size="sm">Save</Button>
      </CardFooter>
    </Card>
  );
}
