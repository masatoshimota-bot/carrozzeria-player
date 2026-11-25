carrozzeria CYAN 直立ロゴ版 / OTTOCAST U2-PLUS 向け

【使い方】
1. Windows 11 では「carrozzeria_CYAN_Straight_Player.html」をChromeで開いてください。
2. 「♫ 動作デモ」で実際の音声解析を確認できます。
3. 「＋ 音楽を追加」でMP3 / WAV / M4Aなどを読み込みます。
4. 「11 BAND EQ」で11バンドの音質を調整します（±12 dB）。
5. 右側の丸いボタンは、上から再生・一時停止、再生・一時停止、次へ、前へです。

【OTTOCAST U2-PLUS で使う場合】
・このZIPのフォルダーの中身（index.html, faceplate.webp, manifest.webmanifest, sw.js, icon画像）をGitHub Pagesのリポジトリの直下へ配置します。
・Google Cloudで登録済みの「承認済みJavaScript生成元」と同じGitHub Pagesドメインで公開してください。
・ブラウザのキャッシュが残った場合は再読み込みしてください。
・Googleドライブ連携はHTTPS上で利用できます。認証が切れた場合は再ログインしてください。
・以前のプレーヤーと同じ公開URL・同じブラウザ保存領域なら、設定済みのGoogleクライアントID、フォルダー、保存曲が引き継がれる設計です。
・Googleへの実接続や実機U2-PLUSでの動作は環境に依存し、こちらで保証していません。

【収録】
index.html              公開用プレーヤー本体
faceplate.webp          ロゴを修正した外観画像
standalone.html         単体利用用HTML
manifest.webmanifest    アプリ起動用設定
sw.js                   オフラインキャッシュ
icon-192.png / icon-512.png  アイコン

【注意】
・32本のバーはリアルタイムFFT解析（表示用）、11バンドEQは音質調整（音声処理用）です。
・YouTubeアプリなど他アプリの内部音声を直接解析することはできません。
・Googleドライブ内の音声を利用する場合、正当なアクセス権が必要です。
・運転中の操作は避けてください。
