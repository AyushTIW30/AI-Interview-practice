const key = (id) => `ai-interview-session-${id}`;

export function saveSession(id, session) {
  localStorage.setItem(key(id), JSON.stringify(session));
}

export function loadSession(id) {
  const raw = localStorage.getItem(key(id));
  return raw ? JSON.parse(raw) : null;
}

export function clearSession(id) {
  localStorage.removeItem(key(id));
}
