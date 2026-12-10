import { describe, expect, it } from 'vitest';
import { keepFrenchPunctuationAttached } from './french-typography';

describe('keepFrenchPunctuationAttached', () => {
  it('makes the spaces before the high punctuation marks and inside the guillemets non-breaking', () => {
    const html = '<p>Un seul : le vôtre ; « vraiment » ? Oui !</p>';

    expect(keepFrenchPunctuationAttached(html)).toBe('<p>Un seul : le vôtre ; « vraiment » ? Oui !</p>');
  });

  it('also works when the punctuation follows an element, or a line break of the source', () => {
    const html = '<p>la partie « <strong>Assets</strong> »,\n  puis <em>Paramètres</em>\n  :</p>';

    expect(keepFrenchPunctuationAttached(html)).toBe(
      '<p>la partie « <strong>Assets</strong> »,\n  puis <em>Paramètres</em> :</p>',
    );
  });

  it('never changes the head, the code, the attributes, the scripts and the styles', () => {
    const html =
      '<head><title>SubRosa : FAQ</title></head><pre>a : b</pre><p title="Note : test"><code>x ? y</code></p>' +
      '<script>const isReady = count > 0 ? true : false;</script><style>a :hover { color: red; }</style>';

    expect(keepFrenchPunctuationAttached(html)).toBe(html);
  });

  it('leaves the punctuation that has no space before it, such as an address or a time', () => {
    const html = '<p>https://subrosa.florobart.fr/?a=1 à 13:10</p>';

    expect(keepFrenchPunctuationAttached(html)).toBe(html);
  });
});
