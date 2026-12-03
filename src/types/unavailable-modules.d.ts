/**
 * Type declarations for packages that source files import but that are not
 * declared in package.json (and therefore never installed):
 *   - googleapis        (src/integrations/adaptive/GoogleCalendarIntegration.ts)
 *   - @anthropic-ai/sdk (src/services/adaptive/AICompanionService.ts)
 *   - @capacitor/device (src/services/phone-integration-service.ts, dynamic import)
 *
 * These shorthand declarations keep the type-check honest about the fact that
 * no typed surface exists for these imports in this codebase, without adding
 * dependencies or changing any runtime behavior.
 */
declare module 'googleapis';
declare module '@anthropic-ai/sdk' {
  // Minimal shape for the surface AICompanionService uses (the package is not
  // installed); the real SDK's client is far richer.
  export default class Anthropic {
    constructor(options?: { apiKey?: string; [key: string]: any });
    messages: any;
  }
}
declare module '@capacitor/device';

// src/services/real-payment-integration.ts calls loadStripe() (from
// @stripe/stripe-js, not installed — the file header notes Stripe is a
// mock until the package is added). Declare the called surface so the
// call type-checks; no runtime behavior is added or changed.
declare function loadStripe(publishableKey: string): Promise<any>;
