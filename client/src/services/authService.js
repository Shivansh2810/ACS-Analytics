import { login as apiLogin, signup as apiSignup } from "@/services/api";

// Thin wrapper around the backend auth endpoints. AuthContext (in
// src/context/AuthContext.jsx) owns the actual session state; this service
// is what talks to the Express API.
// True only when the backend itself couldn't be reached (server down, no
// network, CORS, etc). A rejected login/signup (400/401/409 from our own
// API) is NOT a "backend unreachable" case and must NOT fall back.
function isBackendUnreachable(err) {
  return err instanceof TypeError || err?.name === "TypeError";
}

export async function login(email, password) {
  try {
    return await apiLogin(email, password);
  } catch (err) {
    if (!isBackendUnreachable(err)) {
      // Real auth failure (e.g. wrong password) - surface it, don't fake a session.
      throw err;
    }
    // eslint-disable-next-line no-console
    console.error("[authService] backend unreachable, falling back to local session:", err);
    // Backend not reachable - fall back to a local mock session so the UI
    // keeps working exactly as it did before the Express backend existed.
    return { user: { email, name: email.split("@")[0] }, token: null };
  }
}

export async function signup(name, email, password) {
  try {
    return await apiSignup(name, email, password);
  } catch (err) {
    if (!isBackendUnreachable(err)) {
      throw err;
    }
    // eslint-disable-next-line no-console
    console.error("[authService] backend unreachable, falling back to local session:", err);
    return { user: { name: name || email.split("@")[0], email }, token: null };
  }
}
