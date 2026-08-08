import React, { useEffect, useState } from 'react';
// Build explicit Codespaces-style API host with safe localhost fallback
const VITE_CODESPACE_NAME = import.meta.env.VITE_CODESPACE_NAME;
const API_HOST = VITE_CODESPACE_NAME ? `https://${VITE_CODESPACE_NAME}-8000.app.github.dev` : `http://localhost:8000`;
// component endpoint: `${API_HOST}/api/leaderboard/`

function normalizeList(json: any) {
  if (Array.isArray(json)) return json;
  const keys = ['data', 'items', 'results', 'docs', 'leaderboard'];
  for (const k of keys) if (Array.isArray(json?.[k])) return json[k];
  for (const v of Object.values(json || {})) if (Array.isArray(v)) return v as any[];
  return [];
}

export default function Leaderboard() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = `${API_HOST}/api/leaderboard/`;
    fetch(url)
      .then(res => res.json())
      .then(json => setRows(normalizeList(json)))
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2>Leaderboard</h2>
      {loading ? <div>Loading…</div> : rows.length === 0 ? <div>No leaderboard entries</div> : (
        <ol>
          {rows.map(r => (
            <li key={r._id || r.id}>{r.user?.name || r.user}: {r.score}</li>
          ))}
        </ol>
      )}
    </div>
  );
}
