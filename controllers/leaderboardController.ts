import { Request, Response } from 'express';
import { CountryStats } from '../models/countryStats';
import { StatsService } from '../services/statsService';
import { validCountries } from '../utils/countryFlags';
import pino from "pino";

const logger = pino();

export class LeaderboardController {
  static async getLeaderboard(req: Request, res: Response): Promise<void> {
    try {
      const leaderboard = await CountryStats.find({})
        .sort({ averageTime: -1 })
        .lean();

      const globalStats = await StatsService.getGlobalStats();

      res.json({
        leaderboard: leaderboard.map(country => ({
          country: country.country,
          totalTime: country.totalTime,
          submissions: country.submissions,
          flag: country.flag,
          average: country.averageTime,
          lastUpdated: country.lastUpdated
        })),
        globalStats,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      logger.error('Error fetching leaderboard:');
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async getCountryData(req: Request, res: Response): Promise<void> {
    try {
      const { countryName } = req.params;

      if (!validCountries.includes(countryName)) {
        res.status(404).json({ error: 'Country not found' });
        return;
      }

      const data = await CountryStats.findOne({ country: countryName }).lean();

      if (!data) {
        res.status(404).json({ error: 'No data available for this country' });
        return;
      }

      res.json({
        country: data.country,
        totalTime: data.totalTime,
        submissions: data.submissions,
        flag: data.flag,
        average: data.averageTime,
        lastUpdated: data.lastUpdated
      });
    } catch (error) {
      logger.error('Error fetching country data');
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async getCountries(req: Request, res: Response): Promise<void> {
    res.json({
      countries: validCountries.sort(),
      total: validCountries.length
    });
  }

  static async getStats(req: Request, res: Response): Promise<void> {
    try {
      const globalStats = await StatsService.getGlobalStats();
      res.json(globalStats);
    } catch (error) {
      logger.error('Error fetching stats');
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}