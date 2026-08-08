import React, { useEffect, useState } from 'react';
import { apiUrl } from '../lib/api';

function normalizeList(json: any) {
  if (Array.isArray(json)) return json;
  const keys = ['data', 'items', 'results', 'docs', 'users'];
  for (const k of keys) if (Array.isArray(json?.[k])) return json[k];
  for (const v of Object.values(json || {})) if (Array.isArray(v)) return v as any[];
  return [];
}

export default function Users() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = apiUrl('users');
    fetch(url)
      .then(res => res.json())
      .then(json => setUsers(normalizeList(json)))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      {loading ? <div>Loading…</div> : users.length === 0 ? <div>No users</div> : (
        <ul>
          {users.map(u => (
            <li key={u._id || u.id}>{u.name || u.email}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
