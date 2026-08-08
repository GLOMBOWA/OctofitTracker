import mongoose, { Schema, Document } from 'mongoose';

export interface ILeaderboard extends Document {
  user: mongoose.Types.ObjectId;
  score: number;
  period: string;
  rank: number;
}

const LeaderboardSchema: Schema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  score: { type: Number, required: true },
  period: { type: String, default: 'weekly' },
  rank: { type: Number }
});

export default mongoose.model<ILeaderboard>('Leaderboard', LeaderboardSchema);
