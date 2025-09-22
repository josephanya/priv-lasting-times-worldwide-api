import { Request, Response, NextFunction } from 'express';
import pino from "pino";

const logger = pino();

export const errorHandler = (
    error: any,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    logger.error('Unhandled error');
    res.status(500).json({ error: 'Internal server error' });
};