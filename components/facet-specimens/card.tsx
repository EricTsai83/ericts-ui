import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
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

const settings = [
  ["Rate", "48\u00a0kHz"],
  ["Depth", "24-bit"],
  ["Channels", "Mono"],
] as const;

function Settings() {
  return (
    <dl className="grid grid-cols-3 gap-2 text-sm">
      {settings.map(([term, value]) => (
        <div key={term} className="grid gap-0.5">
          <dt className="text-xs text-muted-foreground">{term}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Header({ action = false }: { action?: boolean }) {
  return (
    <CardHeader>
      <CardTitle>Recording settings</CardTitle>
      <CardDescription>Applied to every new take.</CardDescription>
      {action ? (
        <CardAction>
          <Badge variant="secondary">Default</Badge>
        </CardAction>
      ) : null}
    </CardHeader>
  );
}

function Footer() {
  return (
    <CardFooter className="justify-end gap-2">
      <Button size="sm" variant="ghost">
        Reset
      </Button>
      <Button size="sm">Save</Button>
    </CardFooter>
  );
}

export default function CardSpecimens() {
  return (
    <SpecimenSheet columns={2}>
      <SpecimenRow
        title="Sizes"
        description="Small tightens the gaps and padding around the same parts."
      >
        <Specimen label="default">
          <Card className="w-72">
            <Header />
            <CardContent>
              <Settings />
            </CardContent>
            <Footer />
          </Card>
        </Specimen>
        <Specimen label="sm">
          <Card size="sm" className="w-72">
            <Header />
            <CardContent>
              <Settings />
            </CardContent>
            <Footer />
          </Card>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Parts"
        description="A flat panel on four facets; the footer is a tray below a groove."
      >
        <Specimen label="header · content">
          <Card className="w-72">
            <Header />
            <CardContent>
              <Settings />
            </CardContent>
          </Card>
        </Specimen>
        <Specimen label="card-action">
          <Card className="w-72">
            <Header action />
            <CardContent>
              <Settings />
            </CardContent>
          </Card>
        </Specimen>
        <Specimen label="card-footer">
          <Card className="w-72">
            <Header />
            <CardContent>
              <Settings />
            </CardContent>
            <Footer />
          </Card>
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
