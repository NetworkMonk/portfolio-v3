export function track(event, details) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...details });
}
