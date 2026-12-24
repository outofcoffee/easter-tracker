/**
 * Tile URL utilities for the map basemap.
 *
 * CARTO basemaps (basemaps.cartocdn.com) require an API key, appended as a
 * `key` query parameter on every tile URL. Without a key, CARTO returns
 * placeholder tiles reading "API KEY REQUIRED" instead of map imagery.
 *
 * Get a free key at https://carto.com/basemaps/apikey/ and provide it via
 * the VITE_CARTO_API_KEY environment variable.
 */

const CARTO_TILE_URL =
  'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

/**
 * Build the CARTO raster tile URL for Leaflet, appending the API key as a
 * `key` query parameter when one is provided.
 *
 * @param apiKey CARTO basemaps API key (from VITE_CARTO_API_KEY), if set
 * @returns Tile URL template ready for a Leaflet TileLayer
 */
export const buildCartoTileUrl = (apiKey?: string): string => {
  const key = apiKey?.trim();
  if (!key) {
    return CARTO_TILE_URL;
  }
  return `${CARTO_TILE_URL}?key=${encodeURIComponent(key)}`;
};
