# vocabulary-web
~~~text
vocabulary-web/
├── index.html      # 只放 HTML 骨架與引入 CSS / JS
├── styles.css      # 所有版面與按鈕樣式
├── config.js       # 預設 API 網址、localStorage key、支援格式等設定
├── i18n.js         # 繁中 / 英文 / 德文介面文字字典
├── api.js          # 呼叫後端 /extract-words、/words 的函式
└── app.js          # 事件綁定（貼圖、分頁、勾選、清空、語言切換）

vocabulary-web/
├── index.html      # HTML skeleton and CSS / JS module imports
├── styles.css      # Layout, tabs, form, and button styles
├── config.js       # Default API URL, localStorage keys, and accepted file types
├── i18n.js         # UI text dictionaries for Traditional Chinese, English, and German
├── translator.js   # Active language state, localStorage persistence, and t(key, vars)
├── clipboard.js    # Extracts image files from paste events (supports files and items)
├── dom.js          # Vocabulary list rendering, paste hints, and checkbox state helpers
├── api.js          # Fetch wrappers for backend /extract-words and /words endpoints
└── app.js          # App state, workflow orchestration, and event bindings
~~~


https://huajanchang.github.io/vocabulary-web/


