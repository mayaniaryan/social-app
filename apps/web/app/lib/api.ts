export const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export function authHeaders(accessToken: string): HeadersInit {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  return headers;
}

export async function apiFetch(
  path: string,
  accessToken: string,
  init?: RequestInit
): Promise<Response> {
  return fetch(`${API}${path}`, {
    ...init,
    headers: { ...authHeaders(accessToken), ...(init?.headers as Record<string, string>) }
  });
}
