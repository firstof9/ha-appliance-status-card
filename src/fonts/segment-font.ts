import { DSEG7_CLASSIC_REGULAR_WOFF2 } from './dseg7-classic';

const STYLE_ID = 'appliance-card-segment7-font';
const FONT_FAMILY = 'segment7';

function hasFontFamily(doc: Document, family: string): boolean {
  const fonts = (doc as Document & { fonts?: Iterable<{ family: string }> }).fonts;
  if (!fonts) return false;
  for (const face of fonts) {
    if (face.family.replace(/['"]/g, '') === family) return true;
  }
  return false;
}

/**
 * Registers the 7-segment readout font on the document.
 */
export function ensureSegmentFont(doc: Document = document): void {
  if (doc.getElementById(STYLE_ID)) return;
  // Keep a segment7 font the dashboard already provides
  if (hasFontFamily(doc, FONT_FAMILY)) return;

  // The rule must live in the document because @font-face inside a shadow root is ignored
  const style = doc.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    @font-face {
      font-family: '${FONT_FAMILY}';
      src: url(data:font/woff2;base64,${DSEG7_CLASSIC_REGULAR_WOFF2}) format('woff2');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
      size-adjust: 68%;
    }
  `;
  doc.head.appendChild(style);
}
