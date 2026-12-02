const API_URL = import.meta.env.VITE_API_URL;

export async function apiClient<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    // credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': 'W4W3BM4HDY',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(errorData?.message ?? 'Terjadi kesalahan pada API');
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
