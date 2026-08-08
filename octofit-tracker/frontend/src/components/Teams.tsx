import React, { useEffect, useState } from 'react';
import { fetchList } from '../lib/api';

export default function Teams() {
  const [teams, setTeams] = useState<any[]>([]);

  useEffect(() => {
    fetchList('teams').then(setTeams).catch(() => setTeams([]));
  }, []);

  return (
    <div>
      <h2>Teams</h2>
      {teams.length === 0 ? <div>No teams</div> : (
        <ul>
          {teams.map(t => (
            <li key={t._id || t.id}>{t.name} ({(t.members || []).length} members)</li>
          ))}
        </ul>
      )}
    </div>
  );
}
