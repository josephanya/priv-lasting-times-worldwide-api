import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Submission } from '../models/submission';
import { StatsService } from '../services/statsService';
import { SubmissionRequest } from '../types';
import pino from "pino";

const logger = pino();

export class SubmissionController {
    static async submitTime(req: Request, res: Response): Promise<void> {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({
                    error: 'Validation failed',
                    details: errors.array()
                });
                return;
            }

            const { country, timeInSeconds }: SubmissionRequest = req.body;
            const ipAddress = req.ip || req.connection.remoteAddress || 'unknown';
            const userAgent = req.get('User-Agent') || 'unknown';

            const submission = new Submission({
                country,
                timeInSeconds,
                ipAddress,
                userAgent
            });
            await submission.save();

            const updatedStats = await StatsService.updateCountryStats(country, timeInSeconds);

            logger.info(`New submission: ${country} - ${timeInSeconds}s (Total: ${updatedStats.submissions})`);

            const globalStats = await StatsService.getGlobalStats();

            res.status(201).json({
                message: 'Submission recorded successfully',
                data: {
                    country: updatedStats.country,
                    totalTime: updatedStats.totalTime,
                    submissions: updatedStats.submissions,
                    flag: updatedStats.flag,
                    average: updatedStats.averageTime,
                    lastUpdated: updatedStats.lastUpdated
                },
                globalStats
            });
        } catch (error) {
            logger.error('Error processing submission');
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}
