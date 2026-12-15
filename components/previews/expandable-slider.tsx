"use client";

import * as React from "react";
import { Volume1, Volume2, VolumeX } from "lucide-react";

import { ClickHint } from "@/components/previews/click-hint";
import {
  ExpandableSlider,
  ExpandableSliderTrack,
  ExpandableSliderTrigger,
} from "@/registry/base/ui/expandable-slider";

export default function Preview() {
  const [volume, setVolume] = React.useState(70);
  const [restoreVolume, setRestoreVolume] = React.useState(70);
  const muted = volume === 0;
  const VolumeIcon = muted ? VolumeX : volume < 50 ? Volume1 : Volume2;

  const handleVolumeChange = (next: number) => {
    setVolume(next);

    if (next > 0) {
      setRestoreVolume(next);
    }
  };

  const toggleMute = () => {
    if (muted) {
      setVolume(restoreVolume || 50);
      return;
    }

    setRestoreVolume(volume);
    setVolume(0);
  };

  return (
    <div className="flex min-h-40 w-full items-center justify-center">
      <div className="relative flex items-center">
        {/* Anchored to the left of the trigger so it never sits in the space
            the track grows into. */}
        <ClickHint label="Hover" className="hidden sm:block" />

        <ExpandableSlider
          label="Volume"
          value={volume}
          onValueChange={handleVolumeChange}
          formatValueText={(value) => `${value}%`}
        >
          <ExpandableSliderTrigger
            aria-label={muted ? "Unmute" : "Mute"}
            onClick={toggleMute}
          >
            <VolumeIcon />
          </ExpandableSliderTrigger>
          <ExpandableSliderTrack />
        </ExpandableSlider>
      </div>
    </div>
  );
}
