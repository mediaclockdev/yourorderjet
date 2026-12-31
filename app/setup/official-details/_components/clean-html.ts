const allowed = new Set("A B BR DIV EM I LI OL P S STRIKE STRONG SUB SUP U UL".split(" "));
const dropped = new Set("SCRIPT STYLE TEMPLATE IFRAME OBJECT SVG MATH NOSCRIPT TITLE".split(" "));

export const isSafeLink = (href: string) => /^(https?:\/\/|mailto:)\S+$/i.test(href);

/** Keeps only the formatting the editor offers, so pasted text brings no scripts, styles or images. */
export function cleanHtml(html: string) {
  const { body } = new DOMParser().parseFromString(html, "text/html");
  // Deepest first, so unwrapping an element leaves only children that are already clean.
  for (const element of [...body.querySelectorAll("*")].reverse()) {
    if (dropped.has(element.tagName.toUpperCase())) {
      element.remove();
      continue;
    }
    const href = element.getAttribute("href") ?? "";
    const isLink = element.tagName === "A" && isSafeLink(href);
    if (!allowed.has(element.tagName) || (element.tagName === "A" && !isLink)) {
      element.replaceWith(...element.childNodes);
      continue;
    }
    for (const { name } of [...element.attributes]) element.removeAttribute(name);
    if (isLink) element.setAttribute("href", href);
  }
  return body.innerHTML;
}
