---
"@quartz-community/canvas-page": patch
---

Text nodes no longer show a blank line between paragraphs, headings and list items. Their content kept every line break of the HTML (`white-space: pre-wrap`), also those between blocks. Markdown rendered with the site's plugins, which turn line breaks into `<br>` as Obsidian does, now wraps normally. Basic Markdown (`textNodeMarkdown: basic`) and plain text keep their own line breaks.
