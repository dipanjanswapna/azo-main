const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export function toAbsoluteMediaUrl(url?: string | null) {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  const normalizedPath = url.startsWith("/") ? url : `/${url}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

