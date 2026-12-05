/**
 * Whether a canvas can be panned and zoomed. A canvas page is the canvas, so it always can.
 * An embedded canvas (`![[board.canvas]]`, or a popover preview) follows `enableInteraction`,
 * unless the embed's text after `|` has the word `interactive` or `static`
 * (`![[board.canvas|static]]`), like the words images take as style flags. Obsidian ignores
 * these words in canvas embeds.
 */
export function isInteractive(opts: {
  embedded: boolean;
  /** the embed's `data-embed-alias`: the text after `|`, e.g. `static` or `interactive|400` */
  alias?: string | null;
  enableInteraction: boolean;
}): boolean {
  if (!opts.embedded) return true;
  const words = (opts.alias ?? "").toLowerCase().split(/[|\s]+/);
  if (words.includes("interactive")) return true;
  if (words.includes("static")) return false;
  return opts.enableInteraction;
}
