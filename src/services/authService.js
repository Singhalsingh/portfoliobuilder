const API_URL = "http://localhost:5000/api/auth";

async function request(endpoint, data) {
  const response = await fetch(`${API_URL}/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message || "Authentication failed.");
  }

  return result;
}

export const authService = {
  async register(userData) {
    return request("register", userData);
  },

  async login(credentials) {
    const result = await request("login", credentials);

    if (result.token) {
      localStorage.setItem("token", result.token);
    }

    if (result.user) {
      localStorage.setItem("user", JSON.stringify(result.user));
    }

    return result;
  },

  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser() {
    const user = localStorage.getItem("user");

    try {
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  },

  isLoggedIn() {
    return Boolean(localStorage.getItem("token"));
  },
};

export default authService;