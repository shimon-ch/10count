# ゲーム実況グループ 10COUNTの公式サイト

[Vite+](https://viteplus.dev/) と [Void](https://void.cloud/) で作り、Cloudflare Workers の静的アセットとして配信する。

## 開発

Node.js 24.22 以上(または 26.12 以上)が必要。

```sh
vp install   # 依存関係のインストール
vp dev       # 開発サーバー
vp check     # フォーマット、lint、型検査
vp build     # 本番ビルド(dist/client に HTML を出力)
vp preview   # ビルド結果の確認
```

`vp` をグローバルに入れていない場合は、`yarn vp dev` のように実行する。

## デプロイ

`main` に push すると、GitHub Actions(`.github/workflows/deploy.yml`)が検査とビルドをしてから Cloudflare に公開する。リポジトリの Secrets に `CLOUDFLARE_API_TOKEN` が必要で、未登録の間は公開だけを省略する。

手元から公開する場合は次を実行する。初回は Cloudflare へのサインインを求められる。

```sh
vp run deploy
```

サイト名、URL、メタ情報は `void.config.ts` にある。
