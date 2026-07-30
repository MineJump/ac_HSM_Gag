/**
 * Haengt vorhandene utm_*-Parameter (und ref/gclid u.ae.) aus der aktuellen
 * URL an einen Ziel-Link an, damit Bewerbungen auf den Plakat-QR-Code
 * zurechenbar bleiben.
 */
export function withTrackingParams(
  targetUrl: string,
  currentParams: URLSearchParams,
): string {
  const trackingKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ];

  const forwarded = new URLSearchParams();
  for (const key of trackingKeys) {
    const value = currentParams.get(key);
    if (value) forwarded.set(key, value);
  }

  const forwardedString = forwarded.toString();
  if (!forwardedString) return targetUrl;

  const separator = targetUrl.includes("?") ? "&" : "?";
  return `${targetUrl}${separator}${forwardedString}`;
}
