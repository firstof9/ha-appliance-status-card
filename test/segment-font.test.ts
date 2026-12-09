import { describe, it, expect, afterEach } from 'vitest';
import { ensureSegmentFont } from '../src/fonts/segment-font';

const STYLE_ID = 'appliance-card-segment7-font';

describe('ensureSegmentFont', () => {
  afterEach(() => {
    document.getElementById(STYLE_ID)?.remove();
    delete (document as any).fonts;
  });

  it('adds a segment7 @font-face with an embedded woff2 to the document head', () => {
    ensureSegmentFont();

    const style = document.head.querySelector(`#${STYLE_ID}`);
    expect(style).not.toBeNull();
    expect(style!.textContent).toContain("font-family: 'segment7'");
    expect(style!.textContent).toMatch(/url\(data:font\/woff2;base64,[A-Za-z0-9+/=]+\) format\('woff2'\)/);
  });

  it('adds the rule only once', () => {
    ensureSegmentFont();
    ensureSegmentFont();

    expect(document.head.querySelectorAll(`#${STYLE_ID}`).length).toBe(1);
  });

  it('leaves the document alone when a segment7 font is already registered', () => {
    (document as any).fonts = new Set([{ family: '"segment7"' }]);

    ensureSegmentFont();

    expect(document.getElementById(STYLE_ID)).toBeNull();
  });

  it('registers the font when the card module loads', async () => {
    await import('../src/appliance-card');

    expect(document.getElementById(STYLE_ID)).not.toBeNull();
  });
});
