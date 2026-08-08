import { Router, Request, Response } from 'express';
import User from '../models/user';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const users = await User.find().populate('team');
  res.json({ users });
});

router.post('/', async (req: Request, res: Response) => {
  const payload = req.body;
  const created = await User.create(payload);
  res.status(201).json({ message: 'User created', user: created });
});

export default router;
