import { CirclePlay } from "lucide-react";
import { Button } from "@/core/components/ui/button";
import { Card, CardContent } from "@/core/components/ui/card";
import {
  SectionHeader,
  SectionShell,
  sectionClassName,
} from "@/core/components/landing/landing-primitives";
import { ArrowUpRight } from "lucide-react";

import { getPlaylistVideos } from "../queries/getPlaylistVideos";
import { PlaylistVideoEmbed } from "./PlaylistVideoEmbed";
import type { YouTubePlaylistItem } from "../types";

import Link from "next/link";
import { useLocale, useExtracted } from "next-intl";

export async function Tutorials() {
  const videos = await getPlaylistVideos();

  return <TutorialsContent videos={videos} />;
}

export function TutorialsContent({
  videos,
}: {
  videos: YouTubePlaylistItem[];
}) {
  const t = useExtracted();
  const locale = useLocale();

  if (videos.length === 0) {
    return (
      <section id="tutorials" className={`  ${sectionClassName}`}>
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

  const [featuredVideo, ...roleVideos] = videos;

  return (
    <section id="tutorials" className={`  ${sectionClassName}`}>
      <SectionShell>
        <SectionHeader
          eyebrow={t("Tutorials")}
          title={t("See Zaki System in Action")}
          description={t(
            "A short introduction, then role-based walkthroughs for your whole team.",
          )}
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <Card className="shadow-card group flex flex-col overflow-hidden rounded-xl border-border bg-card transition-shadow hover:shadow-[0_18px_50px_oklch(0.19_0.012_300_/_0.12)]">
            <CardContent className="p-0">
              <PlaylistVideoEmbed
                videoId={featuredVideo.contentDetails.videoId}
                title={featuredVideo.snippet.title}
              />
            </CardContent>
            <CardContent className="p-5 mt-auto">
              <p className="text-sm font-medium text-primary">
                {t("Featured tutorial")}
              </p>
              <h3 className="mt-2 text-xl font-bold">
                {featuredVideo.snippet.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {featuredVideo.snippet.description}
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {roleVideos.map((video) => (
              <Link
                key={video.id}
                href={`${locale}/tutorials#${video.contentDetails.videoId}`}
                className="group block h-full"
              >
                <Card className="relative flex h-full overflow-hidden rounded-2xl border-border/60 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_18px_50px_oklch(0.19_0.012_300_/_0.12)]">
                  <CardContent className="flex w-full items-start gap-4 p-5">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <CirclePlay className="size-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold transition-colors group-hover:text-primary">
                        {video.snippet.title}
                      </h3>

                      <p className="mt-1 text-sm text-muted-foreground">
                        {video.snippet.description}
                      </p>

                      <div className=" flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        {t("Watch this video")}
                        <span className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                          <ArrowUpRight className="size-5" />
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8">
          <Button variant="outline" asChild>
            <Link href={`${locale}/tutorials`}>{t("View all videos")}</Link>
          </Button>
        </div>
      </SectionShell>
    </section>
  );
}
