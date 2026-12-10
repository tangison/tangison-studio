'use client';

import { track } from '@vercel/analytics';

export type StudioAnalyticsEvent =
  | 'brief_submit'
  | 'wa_click'
  | 'mailto_click'
  | 'apply_click'
  | 'case_view';

export function trackStudioEvent(
  event: StudioAnalyticsEvent,
  properties?: Record<string, string | number | boolean>
): void {
  try {
    track(event, properties);
  } catch {
    // Analytics calls must never interrupt navigation or form completion
  }
}
