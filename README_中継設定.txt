Pioneer Net Radio v2.6 / SomaFM 画面内再生のための中継検証版

【判明していること】
- ユーザーのOTTOCAST U2-PLUSでKEXPはアプリ内音声タグ再生に成功。
- SomaFM 7 Inch SoulはChromeで直接URLを開くと再生成功。
- 同じURLはアプリ内audioタグでもiframeでも再生失敗（MEDIA_ERR_SRC_NOT_SUPPORTED / 4）。
- 根本的な原因（配信元の応答ヘッダー、埋め込み制限、ブラウザ実装の違い等）は未確定。

【この版の目的】
自身のCloudflare Workers経由でSomaFMの音声を中継し、audioタグで再生できるかを検証します。
必ず再生できる保証はありません。Cloudflareへの登録とWorkerの公開が必要です。
利用する際はCloudflare/SomaFMのサービス条件を確認してください。
中継を設定しない限りデフォルトで外部サービスには接続しません。

【GitHub Pages】
ZIP内の index.html、network-radio-face.png、pioneer-eq-logo.png、icon類を
以前と同じURLのGitHub Pagesへ上書きしてください。データを消さないため
localStorage / IndexedDB は消去しないでください。

【中継の準備】
1. Cloudflare（https://dash.cloudflare.com/）でアカウントを作成またはサインイン。
2. Workers & PagesからWorkerを新規作成。
3. Workerの編集画面で cloudflare-worker/worker.js の全文を貼り付け、Deploy。
4. 公開された https://(任意の名前).(サブドメイン).workers.dev のURLを控えます。
5. PCのChromeで https://(同URL)/health を開き、
   "service": "pioneer-radio-somafm-relay" が出ることを確認。
6. OTTOCASTでNET RADIOを開き「⚙ SomaFMを画面内で聴くための音声中継設定」を展開。
7. Workerの公開URL（/healthや/radio/7soulは除く）を貼り「接続確認」。
8. 「中継URLを保存」を押す。
9. 7 Inch Soulを選択し「▶ 再生（中継）」を押してテスト。

【失敗した場合】
- 中継先も使えない可能性があります。「↗ Chromeで直接再生」を使ってください。
- 「設定を解除」で元の挙動に戻せます。Google Driveの保存データは変えません。
- Cloudflare Workerの/healthは正常でも、実際の音声ストリームが成功する保証はありません。
- Cloudflareの無料枠、帯域・利用規約は変更される可能性があります。
- 公開Workerは誰でもアクセス可能です。負荷・利用制限を確認し、不要なら削除してください。

【安全性】
- Workerは登録されたSomaFMの5つのURLへの接続のみ許可します。
- 任意のURLの中継は不可で、ログイン情報/Googleドライブデータは送信しません。
- 既存の登録局と音楽設定は削除せず、Worker URLだけ別のキーに保存します。
