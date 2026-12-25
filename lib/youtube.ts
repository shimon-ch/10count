const API_BASE = "https://www.googleapis.com/youtube/v3";
const CHANNEL_ID = "UCpAeYTv3UN48xW0LaavXnPw";

export const CHANNEL_URL = `https://www.youtube.com/channel/${CHANNEL_ID}`;

type Thumbnail = { url: string; width?: number; height?: number };

type ChannelsResponse = {
  items?: { contentDetails: { relatedPlaylists: { uploads: string } } }[];
};

type PlaylistItemsResponse = {
  items?: {
    snippet: { title: string; thumbnails?: Record<string, Thumbnail | undefined> };
    contentDetails: { videoId: string; videoPublishedAt?: string };
    status: { privacyStatus: string };
  }[];
};

export type Video = {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
};

async function request<T>(path: string, params: Record<string, string>, apiKey: string) {
  const response = await fetch(`${API_BASE}/${path}?${new URLSearchParams(params)}`, {
    headers: { "x-goog-api-key": apiKey },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) {
    throw new Error(`YouTube API ${path} returned ${response.status}: ${await response.text()}`);
  }
  return (await response.json()) as T;
}

/** チャンネルに公開された動画を新しい順に返す。1回で2ユニット使う */
export async function getLatestVideos(apiKey: string, count: number): Promise<Video[]> {
  const channels = await request<ChannelsResponse>(
    "channels",
    { part: "contentDetails", id: CHANNEL_ID },
    apiKey,
  );
  const playlistId = channels.items?.[0]?.contentDetails.relatedPlaylists.uploads;
  if (!playlistId) throw new Error(`YouTube channel ${CHANNEL_ID} was not found`);

  // 非公開の動画を除いても count 件残るように多めに取る
  const uploads = await request<PlaylistItemsResponse>(
    "playlistItems",
    { part: "snippet,contentDetails,status", playlistId, maxResults: "20" },
    apiKey,
  );

  return (uploads.items ?? [])
    .flatMap(({ snippet, contentDetails, status }) => {
      const thumbnail = snippet.thumbnails?.medium?.url;
      const publishedAt = contentDetails.videoPublishedAt;
      if (status.privacyStatus !== "public" || !thumbnail || !publishedAt) return [];
      return [{ id: contentDetails.videoId, title: snippet.title, thumbnail, publishedAt }];
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, count);
}
