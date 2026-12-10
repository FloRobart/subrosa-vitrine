import type { APIRoute } from 'astro';

/**
 * Every robot is allowed, including the ones of AI engines:
 * being read by them is the condition to be quoted in their answers.
 */
const AI_BOTS = [
  'GPTBot' /* OpenAI (training) */,
  'OAI-SearchBot' /* ChatGPT Search */,
  'ChatGPT-User' /* ChatGPT when a user asks for a page */,
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended' /* Gemini */,
  'Applebot-Extended',
  'Bingbot' /* also feeds Copilot and ChatGPT Search */,
  'DuckAssistBot',
  'MistralAI-User',
  'CCBot',
];

export const GET: APIRoute = ({ site }) => {
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    ...AI_BOTS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${new URL('sitemap-index.xml', site).href}`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
