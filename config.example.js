// ローカル開発用: このファイルを config.js にコピーしてトークンを入れる (config.js は .gitignore 済み)
// 本番 (GitHub Pages) では GitHub Actions が Secret MAPBOX_TOKEN から config.js を生成する。
// 使うのは pk.* (public) トークンのみ。sk.* は絶対に使わない。URL 制限を必ず設定すること。
window.MAPBOX_TOKEN = 'pk.YOUR_PUBLIC_TOKEN';
