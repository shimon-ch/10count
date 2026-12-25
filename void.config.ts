import { defineConfig } from "void/config";

const siteUrl = "https://10count.shimon-ch.workers.dev";

export default defineConfig({
  target: "cloudflare",
  output: "static",
  routing: { isr: true },
  cloudflare: {
    name: "10count",
    account_id: "90d4fc1d7b328f3b739b2969f3b04d6b",
  },
  worker: {
    compatibility_date: "2026-03-24",
  },
  head: {
    title: "10COUNT OFFICIAL SITE",
    htmlAttrs: { lang: "ja" },
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        name: "description",
        content: "10COUNTは30代限界男性3人組によるゲーム実況グループです。",
      },
      { name: "theme-color", content: "#1f1f1f" },
      { property: "og:title", content: "10COUNT OFFICIAL SITE" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${siteUrl}/ogp.png` },
      { property: "og:url", content: `${siteUrl}/` },
      {
        property: "og:description",
        content: "10COUNTは30代限界男性3人組によるゲーム実況グループです",
      },
      { property: "og:site_name", content: "10COUNT OFFICIAL SITE" },
      { property: "og:locale", content: "ja_JP" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@count10x" },
    ],
    link: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Noto+Sans+JP:wght@100;300;400;500;700&display=swap",
      },
    ],
  },
});
