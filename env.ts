import { defineEnv, string } from "void/env";

export default defineEnv({
  // 未登録でもサイトは動き、VIDEO が COMING SOON になる
  YOUTUBE_API_KEY: string().optional(),
});
