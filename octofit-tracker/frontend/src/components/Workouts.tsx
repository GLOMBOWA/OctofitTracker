import React, { useEffect, useState } from 'react';
import { apiUrl } from '../lib/api';

function normalizeList(json: any) {
  if (Array.isArray(json)) return json;
  const keys = ['data', 'items', 'results', 'docs', 'workouts'];
  for (const k of keys) if (Array.isArray(json?.[k])) return json[k];
  for (const v of Object.values(json || {})) if (Array.isArray(v)) return v as any[];
  return [];
}

export default function Workouts() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = apiUrl('workouts');
    fetch(url)
      .then(res => res.json())
      .then(json => setItems(normalizeList(json)))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2>Workouts</h2>
      {loading ? <div>Loading…</div> : items.length === 0 ? <div>No workouts</div> : (
        <ul>
          {items.map(w => (
            <li key={w._id || w.id}>{w.title} — {w.description}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
