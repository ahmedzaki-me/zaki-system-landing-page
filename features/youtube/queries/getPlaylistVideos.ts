import type {
  YouTubePlaylistItemsResponse,
  YouTubePlaylistItem,
} from "../types";

const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";

export async function getPlaylistVideos(): Promise<YouTubePlaylistItem[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const playlistId = process.env.YOUTUBE_PLAYLIST_ID;

  if (!apiKey || !playlistId) {
    console.error(
      "Missing YOUTUBE_API_KEY or YOUTUBE_PLAYLIST_ID environment variables",
    );
    return [];
  }

  try {
    const url = new URL(`${YOUTUBE_API_BASE}/playlistItems`);
    url.searchParams.set("part", "snippet,contentDetails,status");
    url.searchParams.set("playlistId", playlistId);
    url.searchParams.set("maxResults", "50");
    url.searchParams.set("key", apiKey);

    const response = await fetch(url.toString(), {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(
        `YouTube API request failed: ${response.status} ${errorBody}`,
      );
      return [];
    }

    const data: YouTubePlaylistItemsResponse = await response.json();
    return data.items.filter((item) => item.status?.privacyStatus === "public");
  } catch (error) {
    console.error("Failed to fetch YouTube playlist videos:", error);
    return [];
  }
}
