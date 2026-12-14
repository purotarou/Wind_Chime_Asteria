# 制作の分担

Orcaからプロジェクト直下で使う。Astraがゲーム全体の仕様と美術、採否と統合を担当する。難所を小さな依頼に分け、Claude CodeのSonnetに動きや撮影処理、Geminiの既存ログインを使うagyに独立した検算・テストを割り振る。ゲーム中にAIは呼び出さない。

## 依頼を送る

```sh
npm run team -- check
npm run team -- spirit-motion
npm run team -- rig-tests
```

check はログイン状態と利用枠を照会する。タスク名だけならローカルで入力を検査し、対象とサイズを表示する。送信する場合は次の形で一件ずつ実行する。

```sh
npm run team -- spirit-motion --run --extra-off
npm run team -- rig-tests --run
```

- tasks/ に短い英数字のIDでJSONを置く。provider は claude または gemini、task は完結した依頼、files は必要なファイルだけの配列。既存例を参照。src/ と tests/ の直下のコード、Geminiには media/ 直下のPNGまたはJPEGを最大2枚まで指定できる。書類、ログ、認証情報は指定しない。
- 追加利用オフを確認済みのClaude Proと、Geminiの週・5時間の両枠が各10%以上の場合を個別に確認する。Claudeの追加利用オフは利用者の申告で、CLIからは検証できない。agyは各回 useG1Credits を false に指定する。APIキー等の環境変数を検出した場合は処理を保留する。ブラウザやサービス側の設定を変更しない。外部で設定や契約を変更した場合は再確認する。
- どちらもプロジェクト外の専用一時ディレクトリで起動する。Claudeはツールを無効化し、agyはsandboxとplanモードを指定する。CLI独自のコンテキストや利用上限がある。画像参照の可否は結果と実際の画像を照らして確認する。
- 回答は checks/team/ のタスク名と入力ハッシュに対応するJSONに保存する。担当者が中身を読み、必要な部分を採用・修正してテストする。返答の直接実行や自動適用は行わない。成功済みの同一入力は再利用する。キャッシュはソース配布物に含まず、別環境では送信すると新規に枠を使う。
- 一度に1件。失敗・容量不足・タイムアウト後に自動再送や従量課金APIへの切替はしない。中断してロックが残った場合は checks/team/in-use に記録されたIDとPIDが既に終了しているかを確認し、終了済みならロックを別名で保管してから再開できる。

## 今回の実績

Claude CodeのSonnetがスズのバネ追従と20秒の録画スクリプトの原案を作成。Astraが飛行速度、スナップ、画角、切り替え、保存先を調整した。Geminiの gemini-4-carbon-medium はAポーズの上腕と肘の回転式を検算。画像の比較依頼は時間切れとなったため、Astraが実際のレンダーを確認した。追加のAPIキー、常駐サービス、監視ジョブは使用しない。

契約の参考は [Claudeのプラン利用](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan) と [GoogleのCLI設定](https://antigravity.google/docs/settings/?tab=cli)。この手順でサービス側の差し引き額や残り利用量を保証することはできない。

Geminiの長いテストコード案は180秒で時間切れになった。Claude Codeに同じ検証範囲を渡し、回答をレビューして tests/rig.mjs に統合した。合計9件の単体テストが通った。最後の check は Claude Pro と Gemini の週98%、5時間95%を報告した。これは確認時点の値。

次回はGeminiには数式・短い関数・失敗条件などを1件ずつ、Claude Codeには実装量のあるモジュールと検証スクリプトをまとめて依頼する。入力は対象箇所と必要な型に絞る。長い会話履歴や作業フォルダ全体の送信は不要。Astraは重複実装を避け、ゲーム美術と動作、依頼の境界、統合、最終検証を担当する。
