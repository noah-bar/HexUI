import { afterEach, describe, expect, it, vi } from 'vitest';
import { preventInputZoom } from './preventInputZoom';

// Unit tests run in Node: a stand-in for the browser's navigator and viewport meta.
function setup(userAgent: string, maxTouchPoints = 0) {
  const viewport = { name: 'viewport', content: 'width=device-width, initial-scale=1.0' };
  vi.stubGlobal('navigator', { userAgent, maxTouchPoints });
  vi.stubGlobal('document', { querySelector: () => viewport });
  preventInputZoom();
  return viewport.content;
}

afterEach(() => vi.unstubAllGlobals());

describe('preventInputZoom', () => {
  it('caps the scale on an iPhone', () => {
    expect(setup('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)')).toBe(
      'width=device-width, initial-scale=1.0, maximum-scale=1',
    );
  });

  it('caps the scale on an iPad that presents itself as a Mac', () => {
    expect(setup('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5)).toContain('maximum-scale=1');
  });

  it('leaves other browsers free to zoom', () => {
    expect(setup('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)')).not.toContain('maximum-scale');
    expect(setup('Mozilla/5.0 (Linux; Android 15; Pixel 9)', 5)).not.toContain('maximum-scale');
  });
});
