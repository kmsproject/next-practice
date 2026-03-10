# Next Practice

Next.js のキャッチアップ用プロジェクトです。  
成果物は静的ファイル（SPA/SSG）として出力し、Amazon S3 へのデプロイを想定しています。

## 技術スタック

| カテゴリ | 技術 |
|------|------|
| フレームワーク | [Next.js 16](https://nextjs.org/) (App Router) |
| 言語 | TypeScript |
| スタイリング | [Tailwind CSS v4](https://tailwindcss.com/) |
| Linter / Formatter | [Biome](https://biomejs.dev/) |
| Node.js バージョン管理 | [mise](https://mise.jdx.dev/) |
| 出力形式 | 静的エクスポート（`output: "export"`） |
| デプロイ先 | Amazon S3 |

---

## 開発環境のセットアップ

### 1. mise のインストール（Node.js バージョン管理）

```bash
# macOS (Homebrew)
brew install mise

# シェルへのアクティベーションを追加（使用中のシェルに合わせて選択）
echo 'eval "$(mise activate zsh)"' >> ~/.zshrc   # zsh の場合
echo 'eval "$(mise activate bash)"' >> ~/.bashrc  # bash の場合

# シェルを再読み込み
source ~/.zshrc  # または ~/.bashrc
```

> **参考**: その他のインストール方法は [mise 公式ドキュメント](https://mise.jdx.dev/getting-started.html) を参照してください。

### 2. Node.js のインストール

このプロジェクトは `.mise.toml` で Node.js のバージョンを固定しています。  
プロジェクトのルートディレクトリで以下のコマンドを実行すると、指定バージョンが自動的にインストール・切り替えされます。

```bash
mise install
```

バージョン確認：

```bash
node --version  # v24.x.x と表示されれば OK
```

### 3. 依存パッケージのインストール

```bash
npm install
```

### 4. VS Code 拡張機能のインストール（推奨）

VS Code を使用している場合、`.vscode/extensions.json` に推奨拡張機能が定義されています。  
コマンドパレット（`Cmd+Shift+P`）から「Extensions: Show Recommended Extensions」を実行するとまとめてインストールできます。

| 拡張機能 | 用途 |
|---------|------|
| [Biome](https://marketplace.visualstudio.com/items?itemName=biomejs.biome) | Linter / Formatter |
| [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) | Tailwind CSS 補完 |
| [GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot) | AI コーディング補助 |

---

## 開発フロー

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて確認します。

### Linter / Formatter の実行

```bash
# Lint + Format を一括チェック＆自動修正
npm run check

# Lint のみ
npm run lint

# Format のみ
npm run format
```

### ビルド（静的ファイルの出力）

```bash
npm run build
```

`out/` ディレクトリに静的ファイルが出力されます。このディレクトリの内容を S3 にアップロードします。

---

## Amazon S3 へのデプロイ

### 事前準備

- AWS CLI がインストール済みであること
- S3 バケットの「静的ウェブサイトホスティング」が有効になっていること
- バケットポリシーでパブリック読み取りが許可されていること

### デプロイ手順

```bash
# ビルド
npm run build

# S3 にアップロード（バケット名は適宜変更）
aws s3 sync out/ s3://your-bucket-name --delete
```

---

## プロジェクト構成

```
.
├── .mise.toml          # Node.js バージョン固定（mise 用）
├── .vscode/
│   ├── extensions.json # 推奨 VS Code 拡張機能
│   └── settings.json   # VS Code 設定（Biome をデフォルト Formatter に設定）
├── biome.json          # Biome 設定（Linter / Formatter）
├── next.config.ts      # Next.js 設定（静的エクスポート設定を含む）
├── src/
│   └── app/            # App Router のルートディレクトリ
├── public/             # 静的アセット
└── out/                # ビルド出力（S3 デプロイ対象、git 管理外）
```

## 注意事項

静的エクスポート（`output: "export"`）を使用しているため、以下の Next.js 機能は使用できません：

| 機能 | 理由 |
|------|------|
| Server Actions / API Routes | サーバーが必要 |
| SSR (`getServerSideProps`) | サーバーが必要 |
| `next/image` の画像最適化 | 最適化 API サーバーが必要（`unoptimized: true` で回避済み）|

Client Components や SSG（`generateStaticParams`）は問題なく使用できます。
