const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const RETRY_MESSAGE = "The AI is busy right now. Please retry.";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new Error(RETRY_MESSAGE);
  }

  let data = null;
  const text = await response.text();
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    // 4xx errors carry a meaningful message; 5xx errors are shown as a generic retry message.
    if (response.status >= 500) throw new Error(RETRY_MESSAGE);
    throw new Error(typeof data?.detail === "string" ? data.detail : RETRY_MESSAGE);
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