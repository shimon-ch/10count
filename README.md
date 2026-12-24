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

```sh
yarn void deploy
```

初回は Cloudflare へのサインインを求められる。サイト名やメタ情報は `void.config.ts` にある。
