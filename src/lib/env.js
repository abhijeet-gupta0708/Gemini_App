/**
 * True when the app is opened from the developer's own machine. Used only to
 * choose the right wording for a missing API: a deployed visitor cannot run
 * `npm run server` in a terminal.
 */
export function isLocalhost() {
  if (typeof window === "undefined") return true;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "::1";
}
