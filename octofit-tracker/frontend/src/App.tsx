import React from "react";
import { NavLink, Routes, Route } from 'react-router-dom';
import Users from './components/Users';
import Activities from './components/Activities';
import Teams from './components/Teams';
import Workouts from './components/Workouts';
import Leaderboard from './components/Leaderboard';

export default function App() {
  return (
    <div style={{fontFamily: 'system-ui, sans-serif', padding: 24}}>
      <h1>OctoFit Tracker</h1>
      <nav style={{marginBottom: 16}}>
        <NavLink to="/users" style={{marginRight: 12}}>Users</NavLink>
        <NavLink to="/activities" style={{marginRight: 12}}>Activities</NavLink>
        <NavLink to="/teams" style={{marginRight: 12}}>Teams</NavLink>
        <NavLink to="/workouts" style={{marginRight: 12}}>Workouts</NavLink>
        <NavLink to="/leaderboard">Leaderboard</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<div>Welcome to OctoFit Tracker</div>} />
        <Route path="/users" element={<Users />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/workouts" element={<Workouts />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </div>
  );
}
