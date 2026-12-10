import { defineMiddleware } from 'astro:middleware';
import { SITE } from './config/site';
import { linkBrand } from './lib/brand-links';
import { keepFrenchPunctuationAttached } from './lib/french-typography';

/**
 * Runs at build time (static pages) as well as in development, on the HTML pages only:
 * the other responses (robots.txt, llms.txt, images...) are returned as they are.
 * Every page gets the non-breaking spaces of French typography, and the link of its first
 * "SubRosa" to the installation page, except the installation page itself, which would link to itself.
 */
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;

  const typesetHtml = keepFrenchPunctuationAttached(await response.text());
  const isInstallPage = context.url.pathname === SITE.installPath;
  const html = isInstallPage ? typesetHtml : linkBrand(typesetHtml);

  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
});
