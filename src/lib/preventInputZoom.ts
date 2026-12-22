/**
 * iOS zooms into a field whose text is under 16px when it takes focus, and keeps the page zoomed after. With
 * `maximum-scale=1` in the viewport it no longer does, and since iOS 10 it still lets the user pinch to zoom: so the
 * fields keep the size of the rest of the interface. Only on iOS: elsewhere that setting really stops pinch-zoom, and no
 * other browser zooms on focus. Call it once, before rendering the application.
 */
export function preventInputZoom() {
  if (typeof navigator === 'undefined' || typeof document === 'undefined') return;
  // iPadOS presents itself as a Mac: it has a touch screen.
  const ios =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (!ios) return;
  let viewport = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
  if (!viewport) {
    viewport = document.createElement('meta');
    viewport.name = 'viewport';
    viewport.content = 'width=device-width, initial-scale=1';
    document.head.append(viewport);
  }
  if (/maximum-scale/.test(viewport.content)) return;
  viewport.content = `${viewport.content}, maximum-scale=1`;
}
