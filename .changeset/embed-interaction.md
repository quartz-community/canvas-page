---
"@quartz-community/canvas-page": minor
---

`enableInteraction` now applies to embedded canvases and popover previews only: a canvas page can always be panned and zoomed, as it is the canvas. One embed can differ from the option with a word after `|`: `![[board.canvas|static]]` or `![[board.canvas|interactive]]` (Obsidian ignores it). Opening the canvas page's sidebar no longer pushes part of the canvas off the screen: the canvas gets narrower and fits again, unless you moved it.
