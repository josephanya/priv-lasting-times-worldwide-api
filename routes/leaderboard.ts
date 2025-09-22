import { Router } from 'express';
import { LeaderboardController } from '../controllers/leaderboardController';

const router = Router();

router.get('/', LeaderboardController.getLeaderboard);
router.get('/countries', LeaderboardController.getCountries);
router.get('/stats', LeaderboardController.getStats);
router.get('/country/:countryName', LeaderboardController.getCountryData);

export default router;