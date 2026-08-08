import React, { useEffect, useState } from 'react';
import { fetchList } from '../lib/api';

export default function Activities() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetchList('activities').then(setItems).catch(() => setItems([]));
  }, []);

  return (
    <div>
      <h2>Activities</h2>
      {items.length === 0 ? <div>No activities</div> : (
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
