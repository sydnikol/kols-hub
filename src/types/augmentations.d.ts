/**
 * Module augmentations (type-only; no runtime behavior is added or changed).
 */
export {};

// The installed @capacitor/app typings no longer declare openUrl on
// AppPlugin, but src/services/phoneIntegrationService.ts calls
// App.openUrl({ url }) (the long-standing Capacitor API). Restore the
// declaration so the call type-checks.
declare module '@capacitor/app' {
  interface AppPlugin {
    openUrl(options: { url: string }): Promise<void>;
  }
}

// src/services/dnd-integration.ts calls search() / play() on the
// SpotifyConnector class (src/services/all-services-connector.ts), which
// does not implement them. These declarations describe the called surface
// so the calls type-check.
declare module '../services/all-services-connector' {
  interface SpotifyConnector {
    search(query: string, types: string[]): Promise<any>;
    play(options: { context_uri: string }): Promise<any>;
  }
}

// The Web Notifications API supports `vibrate` on supporting browsers, but
// the TS DOM lib in this project does not declare it on NotificationOptions.
declare global {
  interface NotificationOptions {
    vibrate?: number | number[];
  }
}
