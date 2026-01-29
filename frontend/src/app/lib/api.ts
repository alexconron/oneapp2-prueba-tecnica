const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

type ApiFail = { status: number; message: string };

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  const raw = await res.text();
  const data = raw ? JSON.parse(raw) : null;

  if (res.ok) return data as T;

  const message = (data?.message as string) || "Error";
  const err: ApiFail = { status: res.status, message };
  throw err;
}

export const api = {
  createResponse: (payload: {
    email: string;
    motivation_text: string | null;
    favorite_language: string;
  }) =>
    requestJson<{ message: string }>("/api/responses", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  count: () => requestJson<{ total: number }>("/api/responses/count"),

  recent: () =>
    requestJson<Array<{ email: string; created_at: string }>>(
      "/api/responses/recent",
    ),

  stats: () =>
    requestJson<Array<{ option: string; count: number }>>(
      "/api/responses/stats",
    ),

  byEmail: (email: string) =>
    requestJson<{ email: string; motivation_text: string | null }>(
      `/api/responses/${encodeURIComponent(email)}`,
    ),
};
