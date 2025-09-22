import { body } from 'express-validator';
import { validCountries } from '../utils/countryFlags';

export const validateSubmission = [
    body('country')
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .custom((value) => {
            if (!validCountries.includes(value)) {
                throw new Error('Invalid country');
            }
            return true;
        }),
    body('timeInSeconds')
        .isInt({ min: 1, max: 3600 }) // 1 second to 1 hour
        .withMessage('Time must be between 1 second and 1 hour'),
];