const USERS_KEY = 'pathpulse_users';
const SESSION_KEY = 'pathpulse_session';

export function getStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function registerUser(email, password) {
  const normalized = email.trim().toLowerCase();
  const users = getStoredUsers();
  if (users.some((u) => u.email.toLowerCase() === normalized)) {
    return { ok: false, error: 'An account with this email already exists.' };
  }
  users.push({ email: email.trim(), password });
  saveUsers(users);
  return { ok: true };
}

export function verifyLogin(email, password) {
  const normalized = email.trim().toLowerCase();
  const users = getStoredUsers();
  const match = users.find(
    (u) => u.email.toLowerCase() === normalized && u.password === password
  );
  return !!match;
}

export function setSession(email) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: email.trim() }));
}

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data && typeof data.email === 'string') return data;
    return null;
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
