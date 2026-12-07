# MapboxStudio4styling

## 概要
Mapbox Studio で作成したスタイルを Mapbox GL JS (v3.36.1) で読み込み、スタイリングを試すテスト用リポジトリ。

## 使い方
1. `python3 -m http.server 8000` で起動し http://localhost:8000 を開く（または GitHub Pages）
2. スタイル URL (`mapbox://styles/USER/STYLE_ID`) と **public トークン (pk.)** を入力して「読み込み」
3. URL クエリでも指定可: `?style=mapbox://styles/USER/ID&token=pk...`

トークンはリポジトリに含めず、ブラウザの localStorage にのみ保存される。公開用トークンには URL 制限を設定すること。

## データソース・ライセンス
- コード: CC0 1.0 (`LICENSE`)
- Mapbox のスタイル・タイルは Mapbox の利用規約に従う

## 著者
Taichi Furuhashi (Furuhashi Lab, Aoyama Gakuin University)

## 関連リンク
- https://github.com/mapconcierge/MapboxStudio4styling
