import { authApiConstants } from "../constants/auth.constants";

export const authServices = {
  login,
  logout
};

async function login(username: string, password: string) {
  try {
    const response = await fetch(authApiConstants.POST_LOGIN, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message || "Login failed");
    }

    const data = await response.json();
    return data; 
  } catch (error) {
    throw error;
  }
}

function logout() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
}
