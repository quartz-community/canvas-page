import { describe, expect, it } from "vitest";
import type { PageFrameProps, QuartzPluginData } from "@quartz-community/types";
import CanvasBody from "../src/components/CanvasBody";
import { CanvasFrame } from "../src/frames/CanvasFrame";

interface VNode {
  type: unknown;
  props: Record<string, unknown> & { children?: unknown };
}

function classesIn(node: unknown, out: string[] = []): string[] {
  if (Array.isArray(node)) {
    for (const child of node) classesIn(child, out);
  } else if (node && typeof node === "object" && "props" in node) {
    const vnode = node as VNode;
    if (typeof vnode.props.class === "string") out.push(vnode.props.class);
    classesIn(vnode.props.children, out);
  }
  return out;
}

// A popover preview shows the page's `.popover-hint` elements, every one of them: a hint inside
// another is moved out of it. The canvas body is also embedded in notes (Quartz renders it into
// the page's htmlAst), so the hint belongs to the frame, not the body.
describe("popover-hint", () => {
  const body = (canvasData?: unknown) =>
    CanvasBody()({
      fileData: { slug: "c.canvas", canvasData } as unknown as QuartzPluginData,
      allFiles: [],
      cfg: {},
    } as never);

  it("is not on the canvas body, which notes embed", () => {
    const withData = classesIn(body({ nodes: [], edges: [] }));
    expect(withData).toContain("canvas-page");
    expect(withData.some((c) => c.split(" ").includes("popover-hint"))).toBe(false);
    const empty = classesIn(body());
    expect(empty.some((c) => c.split(" ").includes("popover-hint"))).toBe(false);
  });

  it("is on the canvas frame's stage, around the body", () => {
    const tree = CanvasFrame.render({
      componentData: {},
      pageBody: () => null,
      left: [],
    } as unknown as PageFrameProps);
    expect(classesIn(tree)).toContain("canvas-stage popover-hint");
  });
});
