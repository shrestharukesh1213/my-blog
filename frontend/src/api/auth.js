import { getErrorMessage } from "../functions/error_message";
import { apiRequest } from "./api";

export async function register(email, password) {
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}/auth/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    },
  );

  const text = await response.text();

  let data = null;

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error("The server returned an invalid response.");
    }
  }

  if (!response.ok) {
    throw new Error(getErrorMessage(data));
  }
  return data;
}

export async function login(email, password) {
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}/auth/login?useCookies=false`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    },
  );

  if (!response.ok) {
    throw new Error("Invalid Email or Password");
  }

  const data = await response.json();

  localStorage.setItem("userEmail", email);
  sessionStorage.setItem("accessToken", data.accessToken);
  sessionStorage.setItem("refreshToken", data.refreshToken);

  return data;
}

export function logout() {
  sessionStorage.removeItem("accessToken");
  sessionStorage.removeItem("refreshToken");
}
