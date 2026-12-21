const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api/v1";

export async function apiRequest(endpoint, options = {}) {
  const token = sessionStorage.getItem("accessToken");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type" : "application/json",
      ...(token && {
        Authorization : `Bearer ${token}`
      }),
      ...options.headers
    }
  });

  if(!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      error?.detail ||
      error?.title ||
      `Request failed: ${response.status}`
    );
  }

  if(response.status === 204) return null;

  return response.json();
}