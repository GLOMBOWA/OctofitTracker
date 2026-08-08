import React, { useEffect, useState } from 'react';
import { fetchList } from '../lib/api';

export default function Users() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    fetchList('users').then(setUsers).catch(() => setUsers([]));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      {users.length === 0 ? <div>No users</div> : (
        <ul>
          {users.map(u => (
            <li key={u._id || u.id}>{u.name || u.email}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
