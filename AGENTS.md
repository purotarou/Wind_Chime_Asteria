# 風鈴のアステリア

ユーザーはAstraで全体の判断を保ちつつ、実装量と検証作業をClaude CodeとGeminiに積極的に分けてCodex利用を抑えたい。小さく切れる機能、テスト、撮影スクリプトをまず両者へ割り振る。契約枠の外に出ず、上限で停止する。分担の手順と実行例は [docs/TEAM.md](docs/TEAM.md)。

- ゲームはローカルで開ける形で保つ。外部公開、追加購入、認証情報変更、破壊的操作は保留。
- 主人公と案内役は生成済み。Tripoで同じ依頼を送り直さず、今あるモデルから再構築する。詳細は [docs/RYUKA.md](docs/RYUKA.md)。
- プレイ画面の検証、ビルド、再開手順は README.md と VERIFICATION.md。元からある discussion/ や snake.html を変更しない。
