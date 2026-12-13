export type InstallPlatform = "android" | "ios" | "mac" | "desktop"

/** Device family for the manual install hint (entorb.net/howto-pwa.md). */
// shortcut: UA sniffing, desktop Firefox/Safari-on-Windows get the Chrome/Edge hint; upgrade if users report wrong hints
export function installPlatform(
  ua = navigator.userAgent,
  touchPoints = navigator.maxTouchPoints,
): InstallPlatform {
  if (/android/iu.test(ua)) return "android"
  // iPadOS reports itself as Mac, touch points tell them apart
  if (/iphone|ipad|ipod/iu.test(ua) || (/macintosh/iu.test(ua) && touchPoints > 1)) return "ios"
  if (/macintosh/iu.test(ua)) return "mac"
  return "desktop"
}
