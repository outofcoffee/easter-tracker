/// <reference types="vite/client" />

interface ImportMeta {
  readonly env: {
    readonly MODE: string;
    readonly BASE_URL: string;
    readonly PROD: boolean;
    readonly DEV: boolean;
    readonly VITE_DEBUG?: string;
    readonly VITE_MOCK_TIME?: string;
    readonly VITE_MOCK_DATE?: string;
    /**
     * CARTO basemaps API key, appended to map tile URLs as ?key=...
     * Required for map tiles to load. Get a free key at
     * https://carto.com/basemaps/apikey/
     */
    readonly VITE_CARTO_API_KEY?: string;
    /**
     * Holiday mode for the tracker.
     * Valid values: 'easter' | 'christmas'
     * Default: 'easter'
     */
    readonly VITE_HOLIDAY_MODE?: 'easter' | 'christmas';
    readonly [key: string]: string | undefined;
  }
}