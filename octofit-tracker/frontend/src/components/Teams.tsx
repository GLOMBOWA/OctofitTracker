import React, { useEffect, useState } from 'react';
// Build explicit Codespaces-style API host with safe localhost fallback
const VITE_CODESPACE_NAME = import.meta.env.VITE_CODESPACE_NAME;
const API_HOST = VITE_CODESPACE_NAME ? `https://${VITE_CODESPACE_NAME}-8000.app.github.dev` : `http://localhost:8000`;
// component endpoint: `${API_HOST}/api/teams/`

function normalizeList(json: any) {
  if (Array.isArray(json)) return json;
  const keys = ['data', 'items', 'results', 'docs', 'teams'];
  for (const k of keys) if (Array.isArray(json?.[k])) return json[k];
  for (const v of Object.values(json || {})) if (Array.isArray(v)) return v as any[];
  return [];
}

export default function Teams() {
  const [teams, setTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = `${API_HOST}/api/teams/`;
    fetch(url)
      .then(res => res.json())
      .then(json => setTeams(normalizeList(json)))
      .catch(() => setTeams([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2>Teams</h2>
      {loading ? <div>Loading…</div> : teams.length === 0 ? <div>No teams</div> : (
        <ul>
          {teams.map(t => (
            <li key={t._id || t.id}>{t.name} ({(t.members || []).length} members)</li>
          ))}
        </ul>
      )}
    </div>
  );
}
