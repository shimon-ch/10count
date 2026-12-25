import { defineHandler, type InferProps } from "void";
import { env } from "void/env";
import { getLatestVideos, type Video } from "../lib/youtube";

export type Props = InferProps<typeof loader>;

export const prerender = false;

// 10分間は同じページを返し、過ぎたら裏で作り直す
export const revalidate = 600;

export const loader = defineHandler(async (c): Promise<{ videos: Video[] | null }> => {
  if (!env.YOUTUBE_API_KEY) return { videos: [] };

  try {
    return { videos: await getLatestVideos(env.YOUTUBE_API_KEY, 6) };
  } catch (error) {
    console.error(error);
    // 失敗した結果は長く残さず、1分後に取り直す
    c.header("x-revalidate", "60");
    return { videos: null };
  }
});
