import { CountryStats } from '../models/countryStats';
import { countryFlags } from '../utils/countryFlags';
import pino from "pino";

const logger = pino();

export const seedInitialData = async (): Promise<void> => {
    try {
        const existingCountries = await CountryStats.countDocuments();

        if (existingCountries === 0) {
            console.log('🌱 Seeding initial data...');

            const initialData = [
                { country: 'Nigeria', totalTime: 6420, submissions: 127 },
                { country: 'USA', totalTime: 7080, submissions: 234 },
                { country: 'UK', totalTime: 5550, submissions: 89 },
                { country: 'Germany', totalTime: 6240, submissions: 156 },
                { country: 'France', totalTime: 6900, submissions: 178 },
                { country: 'Japan', totalTime: 4980, submissions: 203 },
                { country: 'Brazil', totalTime: 7320, submissions: 145 },
                { country: 'Australia', totalTime: 6780, submissions: 92 },
                { country: 'Canada', totalTime: 6960, submissions: 167 },
                { country: 'Italy', totalTime: 7200, submissions: 134 }
            ];

            for (const data of initialData) {
                await CountryStats.create({
                    country: data.country,
                    totalTime: data.totalTime,
                    submissions: data.submissions,
                    flag: countryFlags[data.country],
                    averageTime: Math.round(data.totalTime / data.submissions)
                });
            }

            logger.info('✅ Initial data seeded successfully');
        }
    } catch (error) {
        logger.error('❌ Database initialization error:');
    }
};