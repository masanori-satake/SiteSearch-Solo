// ESLint v10 は旧形式（--no-eslintrc / --env）を受け付けないため、
// 従来の指定（browser / webextensions / es2021）を flat config で表す。
// ルールは従来どおり未指定とし、構文エラーの検出だけを行う。
module.exports = [
  {
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "commonjs",
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
        chrome: "readonly",
        browser: "readonly",
      },
    },
  },
  {
    // 拡張機能とWebページのスクリプトは通常の <script> として読まれるため、
    // CommonJSのトップレベルreturnを許容しない。
    files: ["projects/**/*.js"],
    languageOptions: {
      sourceType: "script",
    },
  },
];
