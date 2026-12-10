import { transformHtmlText } from './html-text';

/**
 * French puts a space before the high punctuation marks ( : ; ? ! ) and inside the guillemets « ».
 * With a normal space, the browser may wrap the line right there, and leave a lone "»" or ":" at
 * the start of the next line. This makes these spaces non-breaking in the visible text of a page.
 *
 * Elements left as they are: the <head> (its text is never wrapped), and the code, where a space
 * is part of the content.
 */
const UNCHANGED_ELEMENTS = new Set(['head', 'pre', 'code', 'textarea']);

const NO_BREAK_SPACE = ' ';
const SPACES_BEFORE_PUNCTUATION_PATTERN = /[ \t\r\n]+(?=[:;?!»])/g;
const SPACES_AFTER_OPENING_GUILLEMET_PATTERN = /(?<=«)[ \t\r\n]+/g;

export function keepFrenchPunctuationAttached(html: string): string {
  return transformHtmlText(html, UNCHANGED_ELEMENTS, (text, openUnchangedElements) => {
    if (openUnchangedElements.length > 0) return text;

    return text
      .replace(SPACES_BEFORE_PUNCTUATION_PATTERN, NO_BREAK_SPACE)
      .replace(SPACES_AFTER_OPENING_GUILLEMET_PATTERN, NO_BREAK_SPACE);
  });
}
