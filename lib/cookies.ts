const YEAR = 60 * 60 * 24 * 365;

export function readCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const parts = document.cookie.split("; ");
  const match = parts.find((part) => part.startsWith(name + "="));
  if (!match) return "";
  return decodeURIComponent(match.slice(name.length + 1));
}

export function writeCookie(name: string, value: string): void {
  if (typeof document === "undefined") return;
  document.cookie =
    name +
    "=" +
    encodeURIComponent(value) +
    "; path=/; max-age=" +
    YEAR +
    "; SameSite=Lax";
}
