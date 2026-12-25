# ゲーム実況グループ 10COUNTの公式サイト

[Vite+](https://viteplus.dev/) と [Void](https://void.cloud/) で作り、Cloudflare Workers で配信する。

## 開発

Node.js、パッケージ、開発コマンドはすべて Vite+ の `vp` で扱う。`vp` は [Vite+ の手順](https://viteplus.dev/guide/) でグローバルに入れる。

```sh
vp install   # 依存関係のインストール
vp dev       # 開発サーバー
vp check     # フォーマット、lint、型検査
vp build     # 本番ビルド(dist/client に HTML を出力)
vp preview   # ビルド結果の確認
```

`vp` は `package.json` の `packageManager` に書かれた pnpm を裏で使うので、pnpm を自分で入れる必要はない。パッケージの追加は `vp add <名前>`、更新は `vp update --latest` で行う。`vite-plus` を更新したら、`pnpm-workspace.yaml` の `vite` を、その `vite-plus` が依存する `@voidzero-dev/vite-plus-core` と同じ版にそろえる(`npm view vite-plus dependencies.vite` で確認できる)。

## デプロイ

`main` に push すると、GitHub Actions(`.github/workflows/deploy.yml`)が検査とビルドをしてから Cloudflare に公開する。リポジトリの Secrets に `CLOUDFLARE_API_TOKEN` が必要で、未登録の間は公開だけを省略する。

手元から公開する場合は次を実行する。初回は Cloudflare へのサインインを求められる。

```sh
vp run deploy
```

サイト名、URL、メタ情報は `void.config.ts` にある。

## YouTube の動画一覧

トップページの VIDEO は、YouTube Data API から最新の動画を取得して表示する。トップページだけは Cloudflare Workers が組み立て、10 分間キャッシュする(`pages/index.server.ts`)。動画が増えてもデプロイし直す必要はない。

API キーは、リポジトリの Secrets に `YOUTUBE_API_KEY` として登録すると、デプロイのときに Worker へ送られる。未登録の間は COMING SOON になる。手元で試すときは、`.env` に `YOUTUBE_API_KEY=...` と書く。
