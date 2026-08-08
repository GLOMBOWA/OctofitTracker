import React, { useEffect, useState } from 'react';
import { apiUrl } from '../lib/api';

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
    const url = apiUrl('activities');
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
