const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const DEMO_TOKEN_KEY = 'azo_demo_token';

type ApiOptions = RequestInit & {
  token?: string;
};

export async function apiClient<T = unknown>(endpoint: string, options: ApiOptions = {}): Promise<T> {
  const { token, headers, body, ...rest } = options;
  const fallbackToken =
    typeof window !== 'undefined' ? localStorage.getItem(DEMO_TOKEN_KEY) || '' : '';
  const authToken = token || fallbackToken;
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...rest,
    body,
    headers: {
      ...(!isFormData ? { 'Content-Type': 'application/json' } : {}),
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...(headers || {}),
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.message || 'API request failed');
  }

  return data;
}
