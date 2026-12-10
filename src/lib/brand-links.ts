import { SITE } from '../config/site';
import { transformHtmlText } from './html-text';

/**
 * Turns the first "SubRosa" written in the visible text of an HTML page into a link to
 * the installation page (SITE.installPath). The following mentions stay plain text:
 * one link per page is enough, and a page full of identical links is confusing for
 * visitors and dilutes the internal linking for search engines.
 *
 * Elements where a link would be invalid or annoying are skipped:
 * <head> (title, meta, JSON-LD), headings, existing links, buttons, <summary>
 * (a click must open the FAQ question), captions, form controls, code, SVG...
 * The footer too: the link belongs to the content of the page, not to the footer of every page.
 */
const SKIPPED_ELEMENTS = new Set([
  'head',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'a',
  'button',
  'summary',
  'figcaption',
  'label',
  'select',
  'option',
  'textarea',
  'code',
  'pre',
  'svg',
  'noscript',
  'title',
  'footer',
]);

/* The brand as a whole word: not inside an address (subrosa.florobart.fr), a handle or a longer name */
const BRAND_WORD_PATTERN = /(?<![\p{L}\p{N}_\-./@])SubRosa(?![\p{L}\p{N}_\-@]|\.[\p{L}\p{N}])/u;

export function linkBrand(html: string): string {
  let isBrandLinked = false;

  return transformHtmlText(html, SKIPPED_ELEMENTS, (text, openSkippedElements) => {
    if (isBrandLinked || openSkippedElements.length > 0) return text;

    const mention = BRAND_WORD_PATTERN.exec(text);
    if (!mention) return text;

    isBrandLinked = true;
    const textBefore = text.slice(0, mention.index);
    const textAfter = text.slice(mention.index + mention[0].length);
    return `${textBefore}<a href="${SITE.installPath}" class="brand-link">${mention[0]}</a>${textAfter}`;
  });
}
