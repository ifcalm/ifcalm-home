const SESSION_COOKIE = "ifcalm_session";

export function getSessionToken(request: Request) {
  const cookie = request.headers.get("Cookie") ?? "";
  const match = cookie.match(new RegExp(`${SESSION_COOKIE}=([^;]+)`));
  return match?.[1] ? decodeURIComponent(match[1]) : null;
}

// 本地开发走 http，浏览器会拒收带 Secure 的 Cookie，所以按请求协议决定是否加 Secure。
function isSecureRequest(request: Request) {
  return new URL(request.url).protocol === "https:";
}

export function createSessionCookie(token: string, request: Request) {
  const secure = isSecureRequest(request) ? " Secure;" : "";
  return `${SESSION_COOKIE}=${encodeURIComponent(
    token,
  )}; Path=/; HttpOnly;${secure} SameSite=Lax; Max-Age=${60 * 60 * 24 * 7}`;
}

export function destroySessionCookie(request: Request) {
  const secure = isSecureRequest(request) ? " Secure;" : "";
  return `${SESSION_COOKIE}=; Path=/; HttpOnly;${secure} SameSite=Lax; Max-Age=0`;
}
