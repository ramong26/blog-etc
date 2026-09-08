export function getApiUrl(path: string): string {
  if (typeof window !== 'undefined') return `/api${path}`;

  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) throw new Error('API_BASE_URL is required');

  return `${baseUrl.replace(/\/+$/, '')}${path}`;
}
