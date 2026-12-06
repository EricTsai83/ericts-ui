"use client";

import { Download } from "lucide-react";

import { FacetButton } from "@/registry/facet/ui/facet-button";

export default function Preview() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-6 bg-facet-background px-5 py-8">
      <FacetButton size="lg">
        <Download aria-hidden="true" />
        Download
      </FacetButton>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <FacetButton size="sm">Record</FacetButton>
        <FacetButton tone="neutral" size="sm">
          Settings
        </FacetButton>
        <FacetButton tone="neutral" size="sm" disabled>
          Share
        </FacetButton>
      </div>
    </div>
  );
}
