export interface ApiErrorShape {
  message?: string;
  [key: string]: unknown;
}

export class ApiError extends Error {
  status: number;
  data: ApiErrorShape | null;

  constructor(message: string, status: number, data: ApiErrorShape | null) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

export async function api<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`/api${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  let data: ApiErrorShape | T | null = null;

  try {
    data = (await res.json()) as T | ApiErrorShape;
  } catch {
    data = null;
  }

  if (!res.ok) {
    const errorData = (data as ApiErrorShape) ?? null;

    const message =
      errorData?.message || res.statusText || "API request failed";

    throw new ApiError(message, res.status, errorData);
  }

  return data as T;
}
