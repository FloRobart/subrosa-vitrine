/*
 * A small walker over the HTML pages built by Astro: it finds the runs of text between the tags,
 * so that a change of the text never touches a tag, its attributes, a comment, or the content of
 * a script or a style. It is not a full HTML parser: it relies on the well-formed output of Astro.
 */

const HTML_TOKEN_PATTERN = /<!--[\s\S]*?-->|<\/?[a-zA-Z][^\s/>]*(?:"[^"]*"|'[^']*'|[^'">])*>/g;
const TAG_NAME_PATTERN = /^<(\/?)([a-zA-Z][^\s/>]*)/;

/** Elements whose content is raw text: the walker jumps straight to their closing tag. */
const RAW_TEXT_ELEMENTS = new Set(['script', 'style']);

interface ParsedTag {
  name: string;
  isClosing: boolean;
}

/**
 * Rewrites every run of text of an HTML page with transformText, and keeps everything else as it is.
 *
 * transformText also receives the tracked elements open around the text, the innermost one last,
 * so that it can leave some of them alone (headings, code...). A tracked element must have a closing
 * tag: a void element such as <br> or <img> would stay open forever.
 */
export function transformHtmlText(
  html: string,
  trackedElements: ReadonlySet<string>,
  transformText: (text: string, openTrackedElements: readonly string[]) => string,
): string {
  const openTrackedElements: string[] = [];
  const htmlToken = new RegExp(HTML_TOKEN_PATTERN);
  let output = '';
  let textStart = 0;

  for (let token = htmlToken.exec(html); token; token = htmlToken.exec(html)) {
    output += transformText(html.slice(textStart, token.index), openTrackedElements);
    output += token[0];
    textStart = htmlToken.lastIndex;

    const rawTextEnd = findRawTextEnd(html, token[0], textStart);
    if (rawTextEnd !== undefined) {
      output += html.slice(textStart, rawTextEnd);
      textStart = rawTextEnd;
      htmlToken.lastIndex = rawTextEnd;
      continue;
    }

    trackElement(token[0], trackedElements, openTrackedElements);
  }

  return output + transformText(html.slice(textStart), openTrackedElements);
}

/** End of the raw content opened by a <script> or <style> tag, undefined for any other tag. */
function findRawTextEnd(html: string, tag: string, contentStart: number): number | undefined {
  const parsedTag = parseTag(tag);
  if (!parsedTag || parsedTag.isClosing || !RAW_TEXT_ELEMENTS.has(parsedTag.name)) return undefined;

  const closingTagIndex = html.toLowerCase().indexOf(`</${parsedTag.name}`, contentStart);
  return closingTagIndex === -1 ? html.length : closingTagIndex;
}

/** Keeps the list of the open tracked elements up to date. */
function trackElement(tag: string, trackedElements: ReadonlySet<string>, openTrackedElements: string[]): void {
  const parsedTag = parseTag(tag);
  if (!parsedTag || !trackedElements.has(parsedTag.name)) return;

  if (parsedTag.isClosing) {
    closeElement(parsedTag.name, openTrackedElements);
    return;
  }

  const isSelfClosing = tag.endsWith('/>');
  if (isSelfClosing) return;

  openTrackedElements.push(parsedTag.name);
}

/** Closes an element and the elements left open inside it. */
function closeElement(name: string, openTrackedElements: string[]): void {
  const openingIndex = openTrackedElements.lastIndexOf(name);
  if (openingIndex === -1) return;

  openTrackedElements.length = openingIndex;
}

/** Name of an opening or closing tag, undefined for a comment. */
function parseTag(tag: string): ParsedTag | undefined {
  const match = TAG_NAME_PATTERN.exec(tag);
  if (!match) return undefined;

  return { name: match[2].toLowerCase(), isClosing: match[1] === '/' };
}
