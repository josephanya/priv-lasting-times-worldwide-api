import { Router, Request, Response, NextFunction } from "express";
import leaderboardRoutes from './leaderboard';
import submissionRoutes from './submission';

const router = Router();

router.use('/leaderboard', leaderboardRoutes);
router.use('/submit', submissionRoutes);

export default router;