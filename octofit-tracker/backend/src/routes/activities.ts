import { Router, Request, Response } from 'express';
import Activity from '../models/activity';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const activities = await Activity.find().populate('user');
  res.json({ activities });
});

router.post('/', async (req: Request, res: Response) => {
  const payload = req.body;
  const created = await Activity.create(payload);
  res.status(201).json({ message: 'Activity logged', activity: created });
});

export default router;
