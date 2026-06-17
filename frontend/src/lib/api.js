const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  let data = null;
  const text = await response.text();
  if (text) {
    data = JSON.parse(text);
  }

  if (!response.ok) {
    throw new Error(data?.detail || "Something went wrong. Please try again.");
  }
  return data;
}

export function startInterview(payload) {
  return request("/api/interview/start", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function submitAnswer(payload) {
  return request("/api/interview/answer", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getReport(id) {
  return request(`/api/interview/report/${id}`);
}
