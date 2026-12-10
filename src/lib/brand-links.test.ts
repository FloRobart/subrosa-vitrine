import { describe, expect, it } from 'vitest';
import { SITE } from '../config/site';
import { linkBrand } from './brand-links';

const BRAND_LINK = `<a href="${SITE.installPath}" class="brand-link">SubRosa</a>`;

describe('linkBrand', () => {
  it('links the first mention of the brand only', () => {
    const html = '<p>SubRosa garde vos mots de passe. SubRosa est libre.</p>';

    expect(linkBrand(html)).toBe(`<p>${BRAND_LINK} garde vos mots de passe. SubRosa est libre.</p>`);
  });

  it('skips the head, the headings and the existing links', () => {
    const html = '<head><title>SubRosa</title></head><h1>SubRosa</h1><a href="/faq/">SubRosa</a><p>Avec SubRosa.</p>';

    expect(linkBrand(html)).toBe(
      `<head><title>SubRosa</title></head><h1>SubRosa</h1><a href="/faq/">SubRosa</a><p>Avec ${BRAND_LINK}.</p>`,
    );
  });

  it('never changes the content of scripts and styles', () => {
    const html = '<script>const name = "SubRosa";</script><style>.SubRosa { color: red; }</style><p>SubRosa</p>';

    expect(linkBrand(html)).toBe(
      `<script>const name = "SubRosa";</script><style>.SubRosa { color: red; }</style><p>${BRAND_LINK}</p>`,
    );
  });

  it('links a mention that follows a closed skipped element', () => {
    const html = '<p><code>SubRosa</code> puis SubRosa</p>';

    expect(linkBrand(html)).toBe(`<p><code>SubRosa</code> puis ${BRAND_LINK}</p>`);
  });

  it('ignores the brand inside an address or a longer word', () => {
    const html = '<p>subrosa.florobart.fr, SubRosaApp, @SubRosa et SubRosa.fr</p>';

    expect(linkBrand(html)).toBe(html);
  });
});
