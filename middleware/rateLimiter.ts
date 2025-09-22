import rateLimit from 'express-rate-limit';

export const submitLimiter = rateLimit({
    windowMs: 5 * 60 * 1000, // 5 minutes
    max: 2,
    message: {
        error: 'Too many submissions from this IP, please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false,
});