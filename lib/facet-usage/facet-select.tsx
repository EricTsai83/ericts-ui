import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SampleRate() {
  return (
    <Select items={rates} defaultValue="48">
      <SelectTrigger className="w-44" aria-label="Sample rate">
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectLabel>Sample rate</SelectLabel>
          <SelectItem value="44.1">44.1 kHz</SelectItem>
          <SelectItem value="48">48 kHz</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>High resolution</SelectLabel>
          <SelectItem value="96">96 kHz</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

const rates = [
  { value: "44.1", label: "44.1 kHz" },
  { value: "48", label: "48 kHz" },
  { value: "96", label: "96 kHz" },
];
