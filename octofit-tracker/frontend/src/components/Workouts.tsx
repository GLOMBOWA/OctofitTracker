import React, { useEffect, useState } from 'react';
import { fetchList } from '../lib/api';

export default function Workouts() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetchList('workouts').then(setItems).catch(() => setItems([]));
  }, []);

  return (
    <div>
      <h2>Workouts</h2>
      {items.length === 0 ? <div>No workouts</div> : (
        <ul>
          {items.map(w => (
            <li key={w._id || w.id}>{w.title} — {w.description}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
