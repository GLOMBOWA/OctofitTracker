"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Seed the octofit_db database with test data
 */
const mongoose_1 = __importDefault(require("mongoose"));
const user_1 = __importDefault(require("../models/user"));
const team_1 = __importDefault(require("../models/team"));
const activity_1 = __importDefault(require("../models/activity"));
const workout_1 = __importDefault(require("../models/workout"));
const leaderboard_1 = __importDefault(require("../models/leaderboard"));
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/octofit_db';
async function seed() {
    console.log('Seed the octofit_db database with test data');
    await mongoose_1.default.connect(MONGO_URL);
    // Clear existing data
    await Promise.all([
        user_1.default.deleteMany({}),
        team_1.default.deleteMany({}),
        activity_1.default.deleteMany({}),
        workout_1.default.deleteMany({}),
        leaderboard_1.default.deleteMany({})
    ]);
    // Create users
    const alice = await user_1.default.create({ name: 'Alice Walker', email: 'alice@example.com' });
    const bob = await user_1.default.create({ name: 'Bob Martinez', email: 'bob@example.com' });
    const carol = await user_1.default.create({ name: 'Carol Chen', email: 'carol@example.com' });
    // Create teams
    const alpha = await team_1.default.create({ name: 'Alpha Runners', members: [alice._id, bob._id] });
    const beta = await team_1.default.create({ name: 'Beta Bikers', members: [carol._id] });
    // Assign teams to users
    alice.team = alpha._id;
    await alice.save();
    bob.team = alpha._id;
    await bob.save();
    carol.team = beta._id;
    await carol.save();
    // Create activities
    await activity_1.default.create({ user: alice._id, type: 'run', durationMinutes: 35, distanceKm: 8.2, calories: 420, date: new Date() });
    await activity_1.default.create({ user: bob._id, type: 'cycle', durationMinutes: 50, distanceKm: 22.5, calories: 700, date: new Date() });
    await activity_1.default.create({ user: carol._id, type: 'yoga', durationMinutes: 45, calories: 180, date: new Date() });
    // Create workouts
    await workout_1.default.create({ title: 'Full Body Circuit', description: '45 minute circuit training', exercises: [{ name: 'Push Ups', reps: 12, sets: 3 }, { name: 'Squats', reps: 15, sets: 3 }, { name: 'Plank', durationMinutes: 2 }] });
    await workout_1.default.create({ title: 'Morning Ride', description: '30 minute easy bike', exercises: [{ name: 'Steady Cycle', durationMinutes: 30 }] });
    // Create leaderboard entries
    await leaderboard_1.default.create({ user: alice._id, score: 1250, period: 'weekly', rank: 1 });
    await leaderboard_1.default.create({ user: bob._id, score: 980, period: 'weekly', rank: 2 });
    await leaderboard_1.default.create({ user: carol._id, score: 760, period: 'weekly', rank: 3 });
    console.log('Seeding complete');
    await mongoose_1.default.disconnect();
}
seed().catch(err => {
    console.error('Seeding error', err);
    process.exit(1);
});
