"use client";

import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";

interface PlaylistVideoEmbedProps {
  videoId: string;
  title: string;
}

export function PlaylistVideoEmbed({
  videoId,
  title,
}: PlaylistVideoEmbedProps) {
  return <LiteYouTubeEmbed id={videoId} title={title} poster="sddefault" />;
}
