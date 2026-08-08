import { Router, Request, Response } from 'express';
import Workout from '../models/workout';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const workouts = await Workout.find();
  res.json({ workouts });
});

router.post('/', async (req: Request, res: Response) => {
  const payload = req.body;
  const created = await Workout.create(payload);
  res.status(201).json({ message: 'Workout created', workout: created });
});

export default router;
