---
"@quartz-community/canvas-page": patch
---

Canvases in popover previews (a canvas page, or a note embedding a canvas) are now fitted and pannable/zoomable or static per `enableInteraction` and `|static`/`|interactive` (needs Quartz 5.6's `popover` event), and a `|static` canvas embed is no longer moved out of its embed in a preview.
