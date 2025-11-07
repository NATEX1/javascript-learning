// video-player.jsx
"use client";

import { Card } from "@/components/ui/card";
import {
  VideoPlayer,
  VideoPlayerContent,
  VideoPlayerControlBar,
  VideoPlayerPlayButton,
  VideoPlayerSeekBackwardButton,
  VideoPlayerSeekForwardButton,
  VideoPlayerTimeRange,
  VideoPlayerTimeDisplay,
  VideoPlayerMuteButton,
  VideoPlayerVolumeRange,
  VideoPlayerFullScreenButton,
} from "@/components/ui/shadcn-io/video-player";

export default function LessonVideoPlay({src}) {
  return (
    <Card className="relative p-0 w-full aspect-video overflow-hidden">
      <VideoPlayer
        className="w-full h-full"
        style={{
          "--media-primary-color": "#fff", // progress bar played
          "--media-secondary-color":
            "linear-gradient(to bottom, rgba(0,0,0,0.0), rgba(0,0,0,0.8))",
          "--media-control-hover-background":
            "linear-gradient(to bottom, rgba(0,0,0,0.0), rgba(0,0,0,0.8))",
          "--media-range-track-background": "#334155", // track background
          "--media-text-color": "#fff", // button icon สีขาว
          "--media-background-color": "#000",
        }}
      >
        <VideoPlayerContent
          slot="media"
          src={src}
          crossOrigin="anonymous"
          autoPlay
          preload="auto"
          className="w-full h-full"
          suppressHydrationWarning
          onEnded={() => console.log("Ended!")}
        />
        <VideoPlayerControlBar>
          <VideoPlayerPlayButton />
          <VideoPlayerSeekBackwardButton />
          <VideoPlayerSeekForwardButton />
          <VideoPlayerTimeRange
            style={{ "--media-primary-color": "#7033ff" }}
          />
          <VideoPlayerTimeDisplay showDuration />
          <VideoPlayerMuteButton />
          <VideoPlayerVolumeRange />
          <VideoPlayerFullScreenButton />
        </VideoPlayerControlBar>
      </VideoPlayer>
    </Card>
  );
}
