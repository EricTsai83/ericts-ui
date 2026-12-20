"use client";

import { useState } from "react";
import {
  Aperture,
  Blend,
  Braces,
  CodeXml,
  FilePenLine,
  Frame,
  GitPullRequest,
  Layers,
  MousePointer2,
  PencilRuler,
  ScanSearch,
  Send,
  Sparkles,
  Users,
  Video,
  WandSparkles,
  WifiOff,
  type LucideIcon,
} from "lucide-react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Timeline, type TimelineItem } from "@/registry/base/ui/timeline";

type Milestone = {
  date: string;
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
  activity?: { first: string; last: string; runs: [number, number][] };
};

const releases: Milestone[] = [
  {
    date: "2025-01-14",
    label: "v1.0",
    title: "Public launch",
    icon: Send,
    description:
      "Start with a blank canvas, sketch your first idea, and share a link to the finished board.",
  },
  {
    date: "2025-02-20",
    label: "v1.1",
    title: "Quick capture",
    icon: Aperture,
    description:
      "Drop a screenshot onto the canvas and mark it up without leaving the board.",
  },
  {
    date: "2025-04-08",
    label: "v1.2",
    title: "Shared libraries",
    icon: Layers,
    description:
      "Save colors, type styles, and components in one place for everyone on the team.",
  },
  {
    date: "2025-06-12",
    label: "v2.0",
    title: "Live collaboration",
    icon: MousePointer2,
    description:
      "See your teammates’ cursors as they move. Draw, comment, and edit the same canvas together.",
  },
  {
    date: "2025-07-18",
    label: "v2.1",
    title: "Offline editing",
    icon: WifiOff,
    description:
      "Keep sketching on the train. Your changes sync when you get back online.",
  },
  {
    date: "2025-09-30",
    label: "v2.2",
    title: "Smart selection",
    icon: WandSparkles,
    description:
      "Select one shape and find every layer that shares its fill, stroke, or corner radius.",
  },
  {
    date: "2025-11-05",
    label: "v3.0",
    title: "Motion tools",
    icon: Blend,
    description:
      "Turn two frames into an animation. Set the timing and preview the transition right on the canvas.",
  },
];

const career: Milestone[] = [
  {
    date: "2018-07-02",
    label: "Intern",
    title: "First prototypes",
    icon: PencilRuler,
    description:
      "I spent the summer turning paper sketches into clickable prototypes for usability tests.",
  },
  {
    date: "2019-02-12",
    label: "Designer",
    title: "Product design",
    icon: Frame,
    description:
      "I joined a small team working on the checkout experience for independent shops.",
  },
  {
    date: "2020-06-01",
    label: "Engineer",
    title: "Learning React",
    icon: CodeXml,
    description:
      "I started shipping my own designs and paired with engineers on the trickier interactions.",
  },
  {
    date: "2021-10-14",
    label: "Design systems",
    title: "A shared library",
    icon: Layers,
    description:
      "I brought three product teams together to build and maintain a shared set of accessible components.",
  },
  {
    date: "2023-09-25",
    label: "Lead",
    title: "Growing the team",
    icon: Users,
    description:
      "I hired two design engineers and started a weekly session for critiquing work in progress.",
  },
  {
    date: "2025-04-01",
    label: "Independent",
    title: "My own studio",
    icon: Sparkles,
    description:
      "I opened a small studio building prototypes and design systems for early-stage teams.",
  },
];

// A snapshot from Works. Each pair is an inclusive range of days from the first commit.
const projects: Milestone[] = [
  {
    date: "2026-04-16",
    label: "Systify",
    title: "Systify",
    icon: ScanSearch,
    description:
      "Ask how a GitHub project works and open the cited lines of code to check the answer.",
    activity: {
      first: "Apr 16",
      last: "Sep 10",
      runs: [
        [0, 77],
        [87, 87],
        [136, 136],
        [147, 147],
      ],
    },
  },
  {
    date: "2026-06-14",
    label: "ericts/ui",
    title: "ericts/ui",
    icon: Braces,
    description:
      "Browse animated React components, try the live previews, and install just the ones you need.",
    activity: {
      first: "Jun 16",
      last: "Dec 18",
      runs: [
        [0, 33],
        [51, 79],
        [88, 91],
        [99, 101],
        [114, 126],
        [135, 141],
        [161, 161],
        [169, 185],
      ],
    },
  },
  {
    date: "2026-07-07",
    label: "reviewstuff",
    title: "reviewstuff",
    icon: GitPullRequest,
    description:
      "Review local Git changes from the terminal and get findings as plain text or JSON.",
    activity: {
      first: "Jul 6",
      last: "Nov 30",
      runs: [
        [0, 24],
        [66, 66],
        [85, 85],
        [121, 135],
        [146, 147],
      ],
    },
  },
  {
    date: "2026-09-11",
    label: "RecordStuff",
    title: "RecordStuff",
    icon: Video,
    description:
      "Record a walkthrough and trim out mistakes while keeping the original video intact.",
    activity: {
      first: "Sep 11",
      last: "Dec 18",
      runs: [
        [0, 52],
        [79, 98],
      ],
    },
  },
  {
    date: "2026-10-23",
    label: "Prompt Profile",
    title: "Prompt Profile",
    icon: FilePenLine,
    description:
      "Turn Claude Code and Codex prompt history into a report on how you work with AI.",
    activity: { first: "Oct 23", last: "Nov 1", runs: [[0, 9]] },
  },
  {
    date: "2026-12-04",
    label: "estack",
    title: "estack",
    icon: Layers,
    description:
      "Install reusable skills for debugging, reviewing code, and verifying changes in T3 Code.",
    activity: { first: "Dec 4", last: "Dec 20", runs: [[0, 16]] },
  },
];

function Activity({ first, last, runs }: NonNullable<Milestone["activity"]>) {
  const days = runs[runs.length - 1][1] + 1;
  return (
    <div className="flex w-full max-w-xs items-center gap-3 font-mono text-xs text-chart-2">
      <span className="sr-only">Commit activity from </span>
      {first}
      <span className="relative h-px flex-1 bg-border" aria-hidden>
        {runs.map(([start, end]) => (
          <span
            key={start}
            className="absolute top-1/2 h-1 min-w-1 -translate-y-1/2 rounded-full bg-current"
            style={{
              left: `${(start / days) * 100}%`,
              width: `${((end - start + 1) / days) * 100}%`,
            }}
          />
        ))}
      </span>
      <span className="sr-only"> to </span>
      {last}
    </div>
  );
}

function events(data: Milestone[]): TimelineItem[] {
  return data.map(
    ({ date, label, title, description, icon: Icon, activity }) => ({
      value: label,
      date,
      label,
      content: (
        <div className="flex flex-col [align-items:var(--timeline-align,start)] gap-3">
          <h3 className="flex items-center justify-center gap-2.5 text-2xl font-semibold tracking-[-0.04em] text-balance sm:text-4xl">
            <Icon
              aria-hidden
              className="size-[0.9em] shrink-0 text-chart-2"
              strokeWidth={1.8}
            />
            {title}
          </h3>
          {activity && <Activity {...activity} />}
          <p className="max-w-[48ch] text-sm leading-relaxed text-balance text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>
      ),
    }),
  );
}

const examples = [
  { name: "Changelog", items: events(releases), initial: "v2.0" },
  { name: "Career", items: events(career), initial: "Engineer" },
  { name: "Projects", items: events(projects), initial: "ericts/ui" },
];

export default function Preview() {
  const [example, setExample] = useState(examples[0]);
  return (
    <div className="flex w-full max-w-4xl min-w-0 flex-col items-center gap-10 py-6">
      <ToggleGroup
        aria-label="Timeline example"
        size="sm"
        spacing={1}
        value={[example.name]}
        onValueChange={([name]) => {
          const next = examples.find((entry) => entry.name === name);
          if (next) setExample(next);
        }}
      >
        {examples.map(({ name }) => (
          <ToggleGroupItem key={name} value={name}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Timeline
        key={example.name}
        data-swipe-navigation="ignore"
        aria-label={example.name}
        items={example.items}
        defaultValue={example.initial}
        className="[--timeline-accent:var(--chart-2)]"
      />
    </div>
  );
}
