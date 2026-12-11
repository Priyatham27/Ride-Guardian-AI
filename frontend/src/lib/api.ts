/**
 * Resolve the backend API base URL.
 * - Uses NEXT_PUBLIC_API_URL when explicitly set (except "/" which means same-origin).
 * - In local browser sessions (localhost / 127.0.0.1), falls back to the local FastAPI server.
 * - In deployed browser sessions (e.g. Vercel), returns "" for same-origin /api/* routing.
 */
export function getApiUrl(): string {
  const configured = (process.env.NEXT_PUBLIC_API_URL || "").trim().replace(/\/+$/, "");
  if (configured && configured !== "/") {
    return configured;
  }
  if (typeof window !== "undefined") {
    const { hostname } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return "http://127.0.0.1:8000";
    }
    return "";
  }
  return "http://127.0.0.1:8000";
}
