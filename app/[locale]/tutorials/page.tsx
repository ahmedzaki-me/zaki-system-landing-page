import { getPlaylistVideos } from "@/features/youtube/queries/getPlaylistVideos";
import { PlaylistVideoEmbed } from "@/features/youtube/components/PlaylistVideoEmbed";
import {
  SectionHeader,
  SectionShell,
  sectionClassName,
} from "@/core/components/landing/landing-primitives";
import { Card, CardContent } from "@/core/components/ui/card";
import { CirclePlay } from "lucide-react";

import { useExtracted } from "next-intl";
import type { YouTubePlaylistItem } from "@/features/youtube/types";

export default async function TutorialsPage() {
  const videos = await getPlaylistVideos();

  return <TutorialsPageContent videos={videos} />;
}

export function TutorialsPageContent({
  videos,
}: {
  videos: YouTubePlaylistItem[];
}) {
  const t = useExtracted();

  if (videos.length === 0) {
    return (
      <section className={sectionClassName}>
        <SectionShell>
          <SectionHeader eyebrow="Tutorials" title="Learn at your own pace" />
          <div className="mt-10">
            <Card className="shadow-card rounded-xl border-border bg-card">
              <CardContent className="flex flex-col items-center gap-2 p-10 text-center">
                <CirclePlay className="size-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  {t("Tutorials are on their way. Check back soon.")}
                </p>
              </CardContent>
            </Card>
          </div>
        </SectionShell>
      </section>
    );
  }

  return (
    <section className={sectionClassName}>
      <SectionShell className="mt-10">
        <SectionHeader
          eyebrow="Tutorials"
          title="All tutorials"
          description="Browse every video in the series, from getting started to advanced workflows."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {videos.map((video) => (
            <Card
              key={video.id}
              id={video.contentDetails.videoId}
              className="shadow-card group flex flex-col overflow-hidden rounded-xl border-border bg-card scroll-mt-24 transition-shadow hover:shadow-[0_18px_50px_oklch(0.19_0.012_300_/_0.12)]"
            >
              <CardContent className="p-0">
                <PlaylistVideoEmbed
                  videoId={video.contentDetails.videoId}
                  title={video.snippet.title}
                />
              </CardContent>
              <CardContent className="p-5 mt-auto">
                <h3 className="text-lg font-bold">{video.snippet.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {video.snippet.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionShell>
    </section>
  );
}
