import { describe, expect, it } from "vitest";
import type { PageFrameProps } from "@quartz-community/types";
import { CanvasFrame } from "../src/frames/CanvasFrame";

interface VNode {
  type: unknown;
  props: Record<string, unknown> & { children?: unknown };
}

/** The elements of a tag in a rendered tree. */
function elements(node: unknown, tag: string, out: VNode[] = []): VNode[] {
  if (Array.isArray(node)) {
    for (const child of node) elements(child, tag, out);
  } else if (node && typeof node === "object" && "props" in node) {
    const vnode = node as VNode;
    if (vnode.type === tag) out.push(vnode);
    elements(vnode.props.children, tag, out);
  }
  return out;
}

const frame = (frontmatter?: Record<string, unknown>) =>
  CanvasFrame.render({
    componentData: { fileData: { slug: "c.canvas", frontmatter } },
    pageBody: () => null,
    left: [],
  } as unknown as PageFrameProps);

// The canvas fills the screen and shows no title, so the page had no h1 (search engines and
// screen readers use it); it is visually hidden.
describe("canvas page title", () => {
  it("is the page's h1, visually hidden", () => {
    const h1 = elements(frame({ title: "My Board" }), "h1");
    expect(h1).toHaveLength(1);
    expect(h1[0]!.props.class).toBe("canvas-page-title");
    expect(h1[0]!.props.children).toBe("My Board");
    expect(CanvasFrame.css).toContain(".canvas-page-title");
    expect(CanvasFrame.css).toContain("clip: rect(0, 0, 0, 0)");
  });

  it("is left out without a title", () => {
    expect(elements(frame({}), "h1")).toEqual([]);
    expect(elements(frame(), "h1")).toEqual([]);
  });
});
