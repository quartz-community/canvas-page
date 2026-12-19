import type { PageFrame, PageFrameProps } from "@quartz-community/types";
import type { ComponentChildren } from "preact";

export const CanvasFrame: PageFrame = {
  name: "canvas",
  // full screen: only the left sidebar beside the drawing (the layout report says so)
  slots: ["left"],
  css: `
.page[data-frame="canvas"] {
  max-width: none;
  margin: 0;
  min-height: 100vh;
}

.page[data-frame="canvas"] > #quartz-body {
  grid-template-columns: auto;
  grid-template-rows: 1fr;
  grid-template-areas:
    "grid-center";
  height: 100vh;
  padding: 0;
}

.page[data-frame="canvas"] > #quartz-body > .center.canvas-frame {
  max-width: 100%;
  min-width: 100%;
  height: 100%;
  margin: 0;
}

.page[data-frame="canvas"] > #quartz-body.lock-scroll > * {
  transform: none;
}

/* the page's title for search engines and screen readers; the canvas fills the screen */
.page[data-frame="canvas"] .canvas-page-title {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
`,
  render({ componentData, pageBody: Content, left }: PageFrameProps): unknown {
    const renderSlot = (Component: (props: typeof componentData) => unknown): ComponentChildren =>
      Component(componentData) as ComponentChildren;
    // A canvas page shows no title, so it had no h1 (unless a text node started with "# ").
    const title = componentData.fileData?.frontmatter?.title;
    return (
      <div class="center canvas-frame">
        {title && <h1 class="canvas-page-title">{title}</h1>}
        <button class="canvas-sidebar-toggle" type="button" aria-label="Toggle sidebar">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="canvas-sidebar-icon-open"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="canvas-sidebar-icon-close"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <aside class="canvas-sidebar">
          {left.map((BodyComponent) => renderSlot(BodyComponent))}
        </aside>
        {/* `popover-hint` here, not on the canvas body: the body is also embedded in notes, and a
            nested hint is moved out of its embed in a preview */}
        <div class="canvas-stage popover-hint">{renderSlot(Content)}</div>
      </div>
    );
  },
};
