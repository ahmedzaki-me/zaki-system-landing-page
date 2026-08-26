// types.ts

export interface YouTubeThumbnail {
  url: string;
  width: number;
  height: number;
}

export interface YouTubeThumbnails {
  default?: YouTubeThumbnail;
  medium?: YouTubeThumbnail;
  high?: YouTubeThumbnail;
  standard?: YouTubeThumbnail;
  maxres?: YouTubeThumbnail;
}

export interface YouTubeResourceId {
  kind: string; // "youtube#video"
  videoId: string;
}

export interface YouTubePlaylistItemSnippet {
  publishedAt: string; // ISO date string
  channelId: string;
  title: string;
  description: string;
  thumbnails: YouTubeThumbnails;
  channelTitle: string;
  playlistId: string;
  position: number; // 0-indexed order in the playlist
  resourceId: YouTubeResourceId;
  videoOwnerChannelTitle?: string;
  videoOwnerChannelId?: string;
}

export interface YouTubePlaylistItemContentDetails {
  videoId: string;
  videoPublishedAt?: string;
}

export interface YouTubePlaylistItemStatus {
  privacyStatus: string; // "public" | "unlisted" | "private"
}

export interface YouTubePlaylistItem {
  kind: string; // "youtube#playlistItem"
  etag: string;
  id: string; // playlist item id (different from videoId)
  snippet: YouTubePlaylistItemSnippet;
  contentDetails: YouTubePlaylistItemContentDetails;
  status?: YouTubePlaylistItemStatus;
}

export interface YouTubePageInfo {
  totalResults: number;
  resultsPerPage: number;
}

export interface YouTubePlaylistItemsResponse {
  kind: string;
  etag: string;
  nextPageToken?: string;
  prevPageToken?: string;
  items: YouTubePlaylistItem[];
  pageInfo: YouTubePageInfo;
}
