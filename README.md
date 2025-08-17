# Ultra Room Navigator
U.L.T.R.A. の試合の組み合わせと特別ルールをDiscordに通知するためのツールです。
事前に定義された試合情報（対戦チーム、ルールなど）を基に、指定されたDiscordのWebhook URLへ自動的にメッセージを送信します。

## 必要なもの
*   Node.js
*   npm

## セットアップ
1.  **リポジトリをクローン**
    ```bash
    git clone <repository-url>
    cd ultra-room-navigator
    ```

2.  **依存関係をインストール**
    ```bash
    npm install
    ```

3.  **環境変数を設定**
    プロジェクトのルートディレクトリに`.env`ファイルを作成し、以下のようにDiscordのWebhook URLを設定します。4つのルーム分、URLが必要です。

    ```.env
    DISCORD_WEBHOOK_ROOM_1="YOUR_WEBHOOK_URL_1"
    DISCORD_WEBHOOK_ROOM_2="YOUR_WEBHOOK_URL_2"
    DISCORD_WEBHOOK_ROOM_3="YOUR_WEBHOOK_URL_3"
    DISCORD_WEBHOOK_ROOM_4="YOUR_WEBHOOK_URL_4"
    ```

## 使い方
以下のコマンドを実行することで、指定した試合の案内がDiscordに送信されます。

```bash
node src/main.js [match_key]
```

`[match_key]`には、通知したい試合のキーを指定します。

**例:**
予選第1試合の情報を通知したい場合：

```bash
node src/main.js pre1
```

### 利用可能な試合キー
`src/matches.js`に定義されているキーが利用可能です。