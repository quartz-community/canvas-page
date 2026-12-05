import { describe, expect, it } from "vitest";
import type { FilePath, FullSlug } from "@quartz-community/types";
import { slugifyFilePath } from "@quartz-community/utils/path";
import { renderCanvasText } from "../src/pageType";

const allSlugs = ["Note.md"].map((fp) => slugifyFilePath(fp as FilePath));
const render = (text: string) => renderCanvasText(text, "board.canvas" as FullSlug, allSlugs);

describe("text node wikilinks (basic Markdown)", () => {
  it("ignores spaces around the target and the alias", () => {
    expect(render("[[ Note | the note ]]")).toContain(
      '<a href="./note" class="internal internal-link">the note</a>',
    );
  });

  it("keeps backslashes in the link text", () => {
    expect(render("[[Note|x \\ y]]")).toContain(">x \\ y</a>");
  });

  it("leaves an empty wikilink as written", () => {
    expect(render("[[ |alias]]")).toBe("<p>[[ |alias]]</p>");
  });

  it("leaves root-relative links as written", () => {
    expect(render("[x](/notes/x)")).toBe('<p><a href="/notes/x">x</a></p>');
  });
});

describe("text node line breaks (basic Markdown)", () => {
  it("writes no line break between blocks, which pre-wrap shows as a blank line", () => {
    expect(render("one\n\ntwo")).toBe("<p>one</p><p>two</p>");
    expect(render("# Title\n- a\n- b")).toBe("<h1>Title</h1><ul><li>a</li><li>b</li></ul>");
  });

  it("keeps line breaks inside a paragraph, also next to inline markup", () => {
    expect(render("one\ntwo")).toBe("<p>one\ntwo</p>");
    expect(render("**one**\n[two](https://example.com)")).toBe(
      '<p><strong>one</strong>\n<a href="https://example.com">two</a></p>',
    );
  });

  it("keeps code as written", () => {
    expect(render("```\n<p>\n\n</p>\n```")).toBe(
      "<pre><code>&lt;p&gt;\n\n&lt;/p&gt;\n</code></pre>",
    );
  });
});
