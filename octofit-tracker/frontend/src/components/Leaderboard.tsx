import React, { useEffect, useState } from 'react';
import { fetchList } from '../lib/api';

export default function Leaderboard() {
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    fetchList('leaderboard').then(setRows).catch(() => setRows([]));
  }, []);

  return (
    <div>
      <h2>Leaderboard</h2>
      {rows.length === 0 ? <div>No leaderboard entries</div> : (
        <ol>
          {rows.map(r => (
            <li key={r._id || r.id}>{r.user?.name || r.user}: {r.score}</li>
          ))}
        </ol>
      )}
    </div>
  );
}
