import { Router } from 'express';
import users from './users';
import teams from './teams';
import activities from './activities';
import workouts from './workouts';
import leaderboard from './leaderboard';

const router = Router();

router.use('/users', users);
router.use('/teams', teams);
router.use('/activities', activities);
router.use('/workouts', workouts);
router.use('/leaderboard', leaderboard);

export default router;
