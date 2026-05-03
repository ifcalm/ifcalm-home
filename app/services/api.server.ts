import { getSessionToken } from "./session.server";

type ApiOptions = RequestInit & {
  request?: Request;
};

type AppContext = {
  cloudflare?: {
    env?: Env;
  };
};

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public payload?: unknown,
  ) {
    super(message);
  }
}

export function getEnv(context: unknown): Env {
  const env = (context as AppContext).cloudflare?.env;

  if (!env?.GO_API_BASE_URL) {
    throw new ApiError("缺少 GO_API_BASE_URL 环境变量。", 500);
  }

  return env;
}

export async function apiFetch<T>(env: Env, path: string, options: ApiOptions = {}) {
  const url = new URL(path, env.GO_API_BASE_URL);
  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (env.GO_API_TOKEN) {
    headers.set("X-Internal-Token", env.GO_API_TOKEN);
  }

  const sessionToken = options.request ? getSessionToken(options.request) : null;
  if (sessionToken) {
    headers.set("Authorization", `Bearer ${sessionToken}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const contentType = response.headers.get("Content-Type") ?? "";
  const payload = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new ApiError(`Go API 请求失败：${response.status}`, response.status, payload);
  }

  return payload as T;
}

export function toJsonBody(value: unknown) {
  return JSON.stringify(value);
}
