import { normalizeError } from "@/core/errors/normalize-error";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export async function apiClient<T>(endpoint: string, init?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
    });

    if (!response.ok) {
      throw { message: `Request failed: ${response.statusText}`, status: response.status };
    }

    return (await response.json()) as T;
  } catch (error) {
    throw normalizeError(error);
  }
}
