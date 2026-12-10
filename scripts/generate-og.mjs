/*
 * Generates the sharing image (Open Graph 1200×630) and the Apple touch icon from the logo.
 * Usage: npm run og   (only needed again when the logo or the tagline changes)
 *
 * The other icons (favicon.ico, icons/icon-*.png) come from the brand script of the app,
 * subrosa-app/scripts/generate_brand_icons.py, so that the app and the site share the same files.
 */
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

const projectRoot = new URL('../', import.meta.url);
const outputPath = (relativePath) => new URL(relativePath, projectRoot).pathname;

/* The emblem alone: its inner lines are transparent and need the navy behind them. */
const logo = await readFile(new URL('src/assets/logo.png', projectRoot));
const logoBase64 = logo.toString('base64');

const NAVY_COLOR = '#071F39';
const INK_COLOR = '#F2F5FA';
const SOFT_INK_COLOR = '#C2CEE0';
const ROSE_COLOR = '#F5A3B6';
const LINE_COLOR = '#2F5482';
const CRIMSON_COLOR = '#C82846';

/* The fonts of the site cannot be read by the SVG renderer: close system fonts stand in. */
const DISPLAY_FONT_FAMILY = "'Newsreader', 'Noto Serif Display', 'Noto Serif', 'DejaVu Serif', Georgia, serif";
const TEXT_FONT_FAMILY = "'Public Sans', 'Noto Sans', 'DejaVu Sans', Arial, sans-serif";

/*=============*/
/* Safe dial   */
/*=============*/

/**
 * Draws the tick marks of the dial of a safe, like the one behind the phone of the home page.
 * @param {number} centerX Horizontal center of the dial.
 * @param {number} centerY Vertical center of the dial.
 * @param {number} outerRadius Radius where the ticks start.
 * @returns {string} The SVG lines of the ticks.
 */
function drawDialTicks(centerX, centerY, outerRadius) {
  const TICK_COUNT = 60;
  const TICKS_PER_MAJOR_TICK = 5;
  const ticks = [];

  for (let index = 0; index < TICK_COUNT; index++) {
    const angle = (index / TICK_COUNT) * 2 * Math.PI;
    const isMajor = index % TICKS_PER_MAJOR_TICK === 0;
    const innerRadius = outerRadius - (isMajor ? 20 : 9);

    const x1 = (centerX + innerRadius * Math.sin(angle)).toFixed(1);
    const y1 = (centerY - innerRadius * Math.cos(angle)).toFixed(1);
    const x2 = (centerX + outerRadius * Math.sin(angle)).toFixed(1);
    const y2 = (centerY - outerRadius * Math.cos(angle)).toFixed(1);
    const stroke = isMajor
      ? `stroke="${ROSE_COLOR}" stroke-opacity="0.55" stroke-width="3"`
      : `stroke="${LINE_COLOR}" stroke-width="2"`;

    ticks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${stroke} stroke-linecap="round"/>`);
  }

  return ticks.join('\n    ');
}

/*=====================*/
/* Open Graph image    */
/*=====================*/

const DIAL_CENTER_X = 935;
const DIAL_CENTER_Y = 315;
const DIAL_RADIUS = 250;
const EMBLEM_SIZE = 330;

const openGraphSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="rose-glow" cx="75%" cy="50%" r="45%">
      <stop offset="0" stop-color="${CRIMSON_COLOR}" stop-opacity="0.38"/>
      <stop offset="1" stop-color="${CRIMSON_COLOR}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="${NAVY_COLOR}"/>
  <rect width="1200" height="630" fill="url(#rose-glow)"/>

  <g fill="none">
    <circle cx="${DIAL_CENTER_X}" cy="${DIAL_CENTER_Y}" r="${DIAL_RADIUS}" stroke="${LINE_COLOR}" stroke-width="1.5"/>
    <circle cx="${DIAL_CENTER_X}" cy="${DIAL_CENTER_Y}" r="${DIAL_RADIUS - 50}" stroke="${LINE_COLOR}" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>
    ${drawDialTicks(DIAL_CENTER_X, DIAL_CENTER_Y, DIAL_RADIUS - 10)}
  </g>
  <path d="M ${DIAL_CENTER_X - 9} ${DIAL_CENTER_Y - DIAL_RADIUS - 10} L ${DIAL_CENTER_X + 9} ${DIAL_CENTER_Y - DIAL_RADIUS - 10} L ${DIAL_CENTER_X} ${DIAL_CENTER_Y - DIAL_RADIUS + 4} Z" fill="${CRIMSON_COLOR}"/>

  <image href="data:image/png;base64,${logoBase64}" x="${DIAL_CENTER_X - EMBLEM_SIZE / 2}" y="${DIAL_CENTER_Y - EMBLEM_SIZE / 2}" width="${EMBLEM_SIZE}" height="${EMBLEM_SIZE}"/>

  <text x="80" y="120" font-family="${TEXT_FONT_FAMILY}" font-size="26" font-weight="700" letter-spacing="5" fill="${ROSE_COLOR}">SUBROSA</text>

  <text font-family="${DISPLAY_FONT_FAMILY}" font-weight="500" fill="${INK_COLOR}" font-size="64">
    <tspan x="80" y="240">Vos mots de passe,</tspan>
    <tspan x="80" y="322">gardés <tspan font-style="italic" fill="${ROSE_COLOR}">sous la rose.</tspan></tspan>
  </text>

  <text font-family="${TEXT_FONT_FAMILY}" font-size="26" fill="${SOFT_INK_COLOR}">
    <tspan x="80" y="420">Libre, gratuit et compatible KeePass :</tspan>
    <tspan x="80" y="458">vos secrets restent sur votre téléphone.</tspan>
  </text>

  <text x="80" y="550" font-family="${TEXT_FONT_FAMILY}" font-size="22" font-weight="700" fill="${INK_COLOR}">
    Android · Sans pub · Sans pistage · Code ouvert
  </text>
</svg>`;

await sharp(Buffer.from(openGraphSvg)).png({ compressionLevel: 9 }).toFile(outputPath('public/og-image.png'));

/*=====================*/
/* Apple touch icon    */
/*=====================*/

/* iOS fills the transparent pixels of a touch icon with black: the icon gets the navy of the logo. */
const APPLE_TOUCH_ICON_SIZE = 180;
const APPLE_TOUCH_LOGO_RATIO = 0.72;

const appleLogoSize = Math.round(APPLE_TOUCH_ICON_SIZE * APPLE_TOUCH_LOGO_RATIO);
const appleLogoOffset = Math.round((APPLE_TOUCH_ICON_SIZE - appleLogoSize) / 2);
const resizedLogo = await sharp(logo).resize(appleLogoSize, appleLogoSize).toBuffer();

const appleTouchIcon = await sharp({
  create: { width: APPLE_TOUCH_ICON_SIZE, height: APPLE_TOUCH_ICON_SIZE, channels: 3, background: NAVY_COLOR },
})
  .composite([{ input: resizedLogo, top: appleLogoOffset, left: appleLogoOffset }])
  .png()
  .toBuffer();

/* Compositing a transparent logo adds an alpha channel: flatten it away, the icon must be opaque. */
await sharp(appleTouchIcon)
  .flatten({ background: NAVY_COLOR })
  .png({ compressionLevel: 9 })
  .toFile(outputPath('public/icons/apple-touch-icon.png'));

console.log('og-image.png and icons/apple-touch-icon.png generated.');
