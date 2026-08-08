/**
 * Seed the octofit_db database with test data
 */
import mongoose from 'mongoose';
import User from '../models/user';
import Team from '../models/team';
import Activity from '../models/activity';
import Workout from '../models/workout';
import Leaderboard from '../models/leaderboard';

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/octofit_db';

async function seed() {
  console.log('Seed the octofit_db database with test data');
  await mongoose.connect(MONGO_URL);

  // Clear existing data
  await Promise.all([
    User.deleteMany({}),
    Team.deleteMany({}),
    Activity.deleteMany({}),
    Workout.deleteMany({}),
    Leaderboard.deleteMany({})
  ]);

  // Create users
  const alice = await User.create({ name: 'Alice Walker', email: 'alice@example.com' });
  const bob = await User.create({ name: 'Bob Martinez', email: 'bob@example.com' });
  const carol = await User.create({ name: 'Carol Chen', email: 'carol@example.com' });

  // Create teams
  const alpha = await Team.create({ name: 'Alpha Runners', members: [alice._id, bob._id] });
  const beta = await Team.create({ name: 'Beta Bikers', members: [carol._id] });

  // Assign teams to users
  alice.team = alpha._id; await alice.save();
  bob.team = alpha._id; await bob.save();
  carol.team = beta._id; await carol.save();

  // Create activities
  await Activity.create({ user: alice._id, type: 'run', durationMinutes: 35, distanceKm: 8.2, calories: 420, date: new Date() });
  await Activity.create({ user: bob._id, type: 'cycle', durationMinutes: 50, distanceKm: 22.5, calories: 700, date: new Date() });
  await Activity.create({ user: carol._id, type: 'yoga', durationMinutes: 45, calories: 180, date: new Date() });

  // Create workouts
  await Workout.create({ title: 'Full Body Circuit', description: '45 minute circuit training', exercises: [ { name: 'Push Ups', reps: 12, sets: 3 }, { name: 'Squats', reps: 15, sets: 3 }, { name: 'Plank', durationMinutes: 2 } ] });
  await Workout.create({ title: 'Morning Ride', description: '30 minute easy bike', exercises: [ { name: 'Steady Cycle', durationMinutes: 30 } ] });

  // Create leaderboard entries
  await Leaderboard.create({ user: alice._id, score: 1250, period: 'weekly', rank: 1 });
  await Leaderboard.create({ user: bob._id, score: 980, period: 'weekly', rank: 2 });
  await Leaderboard.create({ user: carol._id, score: 760, period: 'weekly', rank: 3 });

  console.log('Seeding complete');
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error('Seeding error', err);
  process.exit(1);
});

