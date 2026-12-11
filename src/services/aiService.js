const API_URL = "http://localhost:5000/api/ai";

const getToken = () => localStorage.getItem("token");

async function requestAI(endpoint, data) {
  const token = getToken();

  const response = await fetch(`${API_URL}/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(data),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message || "AI service request failed.");
  }

  return result;
}

export const aiService = {
  analyzePortfolio(portfolio) {
    return requestAI("analyze-portfolio", { portfolio });
  },

  improveContent(content) {
    return requestAI("improve-content", { content });
  },

  matchJobs(resume) {
    return requestAI("job-match", { resume });
  },

  getSuggestions(portfolio) {
    return requestAI("suggestions", { portfolio });
  },
};

export default aiService;