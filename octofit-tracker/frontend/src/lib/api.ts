export const CODESPACE_NAME = import.meta.env.VITE_CODESPACE_NAME;
const PORT = 8000;

export const API_HOST = CODESPACE_NAME ? `https://${CODESPACE_NAME}-${PORT}.app.github.dev` : `http://localhost:${PORT}`;

export function apiUrl(path: string) {
  const p = path.replace(/^\//, '');
  return `${API_HOST}/api/${p}`;
}

export async function fetchList(path: string) {
  const res = await fetch(apiUrl(path));
  const json = await res.json();

  // Normalize responses: array, nested under keys, or paginated shape
  if (Array.isArray(json)) return json;
  if (!json || typeof json !== 'object') return [];

  // Common keys that may contain arrays
  const keys = ['data', 'items', 'results', 'docs', 'users', 'activities', 'workouts', 'teams', 'leaderboard'];
  for (const k of keys) {
    if (Array.isArray((json as any)[k])) return (json as any)[k];
  }

  // Fallback: try first array value
  for (const v of Object.values(json)) {
    if (Array.isArray(v)) return v as any[];
  }

  return [];
}
