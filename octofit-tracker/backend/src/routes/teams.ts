import { Router, Request, Response } from 'express';
import Team from '../models/team';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const teams = await Team.find().populate('members');
  res.json({ teams });
});

router.post('/', async (req: Request, res: Response) => {
  const payload = req.body;
  const created = await Team.create(payload);
  res.status(201).json({ message: 'Team created', team: created });
});

export default router;
