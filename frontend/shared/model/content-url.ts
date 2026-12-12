export function optionalText(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

export function httpUrl(value: unknown): string | undefined {
  const text = optionalText(value);
  if (!text) return undefined;
  try {
    const url = new URL(text);
    return url.protocol === 'https:' || url.protocol === 'http:'
      ? url.href
      : undefined;
  } catch {
    return undefined;
  }
}

export function imageUrl(value: unknown): string | undefined {
  const text = optionalText(value);
  if (!text) return undefined;
  if (/^\/(?!\/)[^\\\s]*$/.test(text)) return text;
  return httpUrl(text);
}
