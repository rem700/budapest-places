/** Parses an address or returns null. URL.canParse is missing in browsers older than 2023. */
export function parseUrl(text: string): URL | null {
  try {
    return new URL(text);
  } catch {
    return null;
  }
}
