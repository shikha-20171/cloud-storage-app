const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:5001";

export interface File {
  id: string;
  name: string;
  type: string;
}

export interface AuthResponse {
  token?: string;
  message?: string;
  user?: {
    id: number;
    email: string;
  };
  error?: string;
}

async function handleJsonResponse<T>(response: Response): Promise<T> {
  const data = await response.json();

  if (!response.ok) {
    const message =
      typeof data?.error === "string"
        ? data.error
        : `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data;
}

async function postJson<T>(path: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return handleJsonResponse<T>(res);
}

export async function getFiles<T = File[]>(type: string): Promise<T> {
  const res = await fetch(`${API_URL}/api/files?type=${type}`);
  return handleJsonResponse<T>(res);
}

export async function deleteFile(id: string) {
  const res = await fetch(`${API_URL}/api/trash/${id}`, { method: "DELETE" });
  return handleJsonResponse(res);
}

export async function restoreFile(id: string) {
  const res = await fetch(`${API_URL}/api/trash/${id}/restore`, { method: "POST" });
  return handleJsonResponse(res);
}

export async function starFile(id: string) {
  const res = await fetch(`${API_URL}/api/stars/${id}`, { method: "POST" });
  return handleJsonResponse(res);
}

export async function shareFile(id: string, email: string) {
  return postJson(`/api/shares/${id}`, { email });
}

export async function loginUser(email: string, password: string): Promise<AuthResponse> {
  return postJson<AuthResponse>("/api/auth/login", { email, password });
}

export async function registerUser(email: string, password: string): Promise<AuthResponse> {
  return postJson<AuthResponse>("/api/auth/register", { email, password });
}
