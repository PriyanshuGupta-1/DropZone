const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const TOKEN_KEY = "dropzone_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export const getShareUrl = (shareToken) => `${BASE_URL}/api/files/share/${shareToken}`;

async function request(path, { method = "GET", body, auth = true, headers = {} } = {}) {
  const finalHeaders = { ...headers };
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

  if (!isFormData && body !== undefined && typeof body !== "string" && !finalHeaders["Content-Type"]) {
    finalHeaders["Content-Type"] = "application/json";
  }

  if (auth) {
    const token = getToken();
    if (token) {
      finalHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: finalHeaders,
    body:
      body === undefined
        ? undefined
        : isFormData || typeof body === "string"
          ? body
          : JSON.stringify(body),
  });

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (res.status === 401 && auth) {
    clearToken();
  }

  if (!res.ok) {
    const message = data && typeof data === "object" && data.message ? data.message : `Request failed (${res.status})`;
    throw new Error(message);
  }

  return data;
}

export const authApi = {
  register: (payload) => request("/api/auth/register", { method: "POST", body: payload, auth: false }),
  login: (payload) => request("/api/auth/login", { method: "POST", body: payload, auth: false }),
  me: () => request("/api/auth/me"),
};

export const filesApi = {
  list: () => request("/api/files"),
  upload: (file, expiryHours = 24) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("expiryHours", String(expiryHours));
    return request("/api/files/upload", { method: "POST", body: formData });
  },
  deleteFile: (id) => request(`/api/files/${id}`, { method: "DELETE" }),
};