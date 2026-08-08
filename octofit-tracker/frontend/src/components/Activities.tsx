import React, { useEffect, useState } from 'react';
// Build explicit Codespaces-style API host with safe localhost fallback
const VITE_CODESPACE_NAME = import.meta.env.VITE_CODESPACE_NAME;
const API_HOST = VITE_CODESPACE_NAME ? `https://${VITE_CODESPACE_NAME}-8000.app.github.dev` : `http://localhost:8000`;
// component endpoint: `${API_HOST}/api/activities/`

function normalizeList(json: any) {
  if (Array.isArray(json)) return json;
  const keys = ['data', 'items', 'results', 'docs', 'activities'];
  for (const k of keys) if (Array.isArray(json?.[k])) return json[k];
  for (const v of Object.values(json || {})) if (Array.isArray(v)) return v as any[];
  return [];
}

export default function Activities() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = `${API_HOST}/api/activities/`;
    fetch(url)
      .then(res => res.json())
      .then(json => setItems(normalizeList(json)))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2>Activities</h2>
      {loading ? <div>Loading…</div> : items.length === 0 ? <div>No activities</div> : (
        <table>
          <thead><tr><th>User</th><th>Type</th><th>Duration</th><th>Distance</th></tr></thead>
          <tbody>
            {items.map(a => (
              <tr key={a._id || a.id}>
                <td>{a.user?.name || a.user}</td>
                <td>{a.type}</td>
                <td>{a.durationMinutes}</td>
                <td>{a.distanceKm ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
