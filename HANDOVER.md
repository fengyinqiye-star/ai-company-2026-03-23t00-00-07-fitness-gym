# 引き渡しガイド — IRON GATE FITNESS コーポレートサイト

## このドキュメントについて

本ドキュメントは、納品後にお客様ご自身でサイトを管理・運用するためのガイドです。
一括払い契約のため、GitHubリポジトリはお客様のアカウントに移管済みです。

---

## お客様が管理するもの

### 1. GitHubリポジトリ

- URL: （移管後のリポジトリURL）
- ソースコードの全権限はお客様にあります
- mainブランチへのpushで自動デプロイが走ります

### 2. Vercel（ホスティング）

- ダッシュボード: https://vercel.com/dashboard
- GitHubと連携済みのため、mainブランチにpushすると30秒〜1分で自動デプロイされます
- 環境変数の変更: Settings > Environment Variables

### 3. 外部サービス・APIキー

| サービス | 用途 | 管理場所 |
|---------|------|---------|
| Resend | 体験申込フォームのメール送信 | Vercel環境変数 `RESEND_API_KEY` |

---

## サイトの更新方法

### テキスト・コンテンツの変更

すべてのサイトコンテンツは `src/data/` 以下のTypeScriptファイルで管理されています。
GitHubリポジトリ上でファイルを直接編集してコミットするだけで自動デプロイされます。

| ファイル | 内容 |
|---------|------|
| `src/data/programs.ts` | プログラム情報（ダイエット・筋肉増量・姿勢改善・ボクシング） |
| `src/data/trainers.ts` | トレーナー一覧（氏名・資格・担当店舗・得意分野） |
| `src/data/pricing.ts` | 料金プラン（月額・回数券・体験コース） |
| `src/data/locations.ts` | 店舗情報（六本木・渋谷・銀座）・設備・アクセス |
| `src/data/results.ts` | ビフォーアフター事例 |
| `src/data/faq.ts` | よくある質問（カテゴリ別） |
| `src/data/navigation.ts` | ナビゲーションメニュー |

### 画像の差し替え

現在すべての画像はプレースホルダーです。実際の写真に差し替える手順:

1. `public/images/` 以下の対応するパスに画像を配置
2. 推奨サイズ:
   - ヒーロー画像: 1920x1080px
   - プログラム: 800x600px
   - トレーナー: 400x500px（縦長）
   - 店舗: 800x600px
   - ビフォーアフター: 400x600px（縦長）
   - OG画像: 1200x630px
3. mainブランチにpushすると自動反映

### 大きな機能追加

新しい開発案件としてご依頼ください。

---

## 環境変数一覧

| 変数名 | 用途 | 設定場所 |
|--------|------|---------|
| `RESEND_API_KEY` | メール送信APIキー（Resend） | Vercel環境変数 |
| `ADMIN_EMAIL` | 体験申込通知の受信先メールアドレス | Vercel環境変数 |
| `NEXT_PUBLIC_SITE_URL` | サイトのURL（SEO・OGP用） | Vercel環境変数 |

---

## Resend（メール）の設定

体験申込フォームからメールを受信するために必要です。

1. https://resend.com でアカウント作成
2. ドメインを認証（独自ドメインがある場合）
3. APIキーを作成
4. Vercelの Settings > Environment Variables に `RESEND_API_KEY` を設定
5. `ADMIN_EMAIL` に体験申込メールの受信先アドレスを設定
6. `src/app/api/trial/route.ts` の `from` アドレスを認証済みドメインのメールアドレスに変更

---

## トラブルシューティング

### サイトが表示されない

1. Vercelダッシュボード（https://vercel.com/dashboard）でデプロイ状態を確認
2. 最新のデプロイが「Ready」になっているか確認
3. エラーがある場合はデプロイログを確認

### ビルドエラーが出る

1. Vercelのデプロイログでエラーメッセージを確認
2. 直近の変更をrevertして再デプロイ
3. ローカル環境で `npm run build` を実行してエラーを再現・確認

### メール送信が動かない

1. Vercelの環境変数に `RESEND_API_KEY` と `ADMIN_EMAIL` が設定されているか確認
2. Resendのダッシュボードでドメイン認証済みか確認
3. `src/app/api/trial/route.ts` の `from` アドレスが認証済みドメインか確認

### ビルド時にメモリ不足エラーが出る場合

Vercelの環境変数に以下を追加してください:
```
NODE_OPTIONS=--max-old-space-size=4096
```

---

## サポート

納品後30日間は軽微な不具合対応を無料で承ります。
それ以降の修正・機能追加は別途お見積もりとなります。

お問い合わせ: https://ai-company.dev
