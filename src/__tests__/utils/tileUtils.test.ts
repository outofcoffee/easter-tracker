import { describe, it, expect } from 'vitest';
import { buildCartoTileUrl } from '../../utils/tileUtils';

const PLAIN_URL =
  'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

describe('buildCartoTileUrl', () => {
  it('returns the plain tile URL when no API key is set', () => {
    expect(buildCartoTileUrl()).toBe(PLAIN_URL);
    expect(buildCartoTileUrl('')).toBe(PLAIN_URL);
    expect(buildCartoTileUrl('   ')).toBe(PLAIN_URL);
  });

  it('appends the API key as a key query parameter when set', () => {
    expect(buildCartoTileUrl('cb1_abc123')).toBe(`${PLAIN_URL}?key=cb1_abc123`);
  });

  it('trims surrounding whitespace from the API key', () => {
    expect(buildCartoTileUrl('  cb1_abc123  ')).toBe(`${PLAIN_URL}?key=cb1_abc123`);
  });

  it('URL-encodes API keys containing special characters', () => {
    const url = buildCartoTileUrl('key with spaces&more');
    expect(url).toBe(`${PLAIN_URL}?key=key%20with%20spaces%26more`);
  });

  it('keeps the Leaflet placeholders intact for the TileLayer to expand', () => {
    const url = buildCartoTileUrl('cb1_abc123');
    expect(url).toContain('{s}');
    expect(url).toContain('{z}');
    expect(url).toContain('{x}');
    expect(url).toContain('{y}');
    expect(url).toContain('{r}');
  });
});
