import mongoose, { Schema, Document } from 'mongoose';

export interface IWorkout extends Document {
  title: string;
  description?: string;
  exercises: { name: string; reps?: number; sets?: number; durationMinutes?: number }[];
}

const WorkoutSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  exercises: [
    {
      name: { type: String, required: true },
      reps: Number,
      sets: Number,
      durationMinutes: Number
    }
  ]
});

export default mongoose.model<IWorkout>('Workout', WorkoutSchema);
