const API_URL = "http://localhost:5000/api/portfolios";

async function request(endpoint = "", options = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message || "Portfolio request failed.");
  }

  return result;
}

export const portfolioService = {
  getAll() {
    return request();
  },

  getById(id) {
    return request(`/${encodeURIComponent(id)}`);
  },

  create(portfolioData) {
    return request("", {
      method: "POST",
      body: JSON.stringify(portfolioData),
    });
  },

  update(id, portfolioData) {
    return request(`/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(portfolioData),
    });
  },

  delete(id) {
    return request(`/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  },

  getPublic(username) {
    return request(`/public/${encodeURIComponent(username)}`);
  },
};

export default portfolioService;