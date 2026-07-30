const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

/**
 * Haengt vorhandene utm_*-Parameter aus der aktuellen URL an einen
 * Ziel-Link an, damit Bewerbungen auf den Plakat-QR-Code zurechenbar
 * bleiben.
 */
export function withTrackingParams(
  targetUrl: string,
  currentParams: URLSearchParams,
): string {
  const forwarded = new URLSearchParams();
  for (const key of TRACKING_KEYS) {
    const value = currentParams.get(key);
    if (value) forwarded.set(key, value);
  }

  const forwardedString = forwarded.toString();
  if (!forwardedString) return targetUrl;

  const separator = targetUrl.includes("?") ? "&" : "?";
  return `${targetUrl}${separator}${forwardedString}`;
}

/**
 * Extrahiert die utm_*-Parameter aus der aktuellen URL als flaches
 * Objekt, z.B. um sie als Properties an @vercel/analytics track() zu
 * haengen.
 */
export function getTrackingProps(
  currentParams: URLSearchParams,
): Record<string, string> {
  const props: Record<string, string> = {};
  for (const key of TRACKING_KEYS) {
    const value = currentParams.get(key);
    if (value) props[key] = value;
  }
  return props;
}
