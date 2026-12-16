export type Locale = "en" | "ar";
/** Stable English canonical paths remain at the root; Arabic is explicit. */
export function englishPath(pathname: string): string {
  const path =
    pathname === "/ar" ? "/" : pathname.replace(/^\/ar(?=\/)/, "") || "/";
  if (!path.startsWith("/") || path.startsWith("//") || /[?#\\]/.test(path))
    return "/";
  return path.endsWith("/") ? path : path + "/";
}
export function localePath(pathname: string, locale: Locale): string {
  const path = englishPath(pathname);
  return locale === "ar" ? "/ar" + path : path;
}
export function languageAlternates(path: string) {
  return {
    en: localePath(path, "en"),
    ar: localePath(path, "ar"),
    "x-default": localePath(path, "en"),
  };
}
