import { CountryStats } from '../models/countryStats';
import { GlobalStats } from '../types/index';
import { validCountries, countryFlags } from '../utils/countryFlags';

export class StatsService {
    static calculateAverage(totalTime: number, submissions: number): number {
        return submissions > 0 ? Math.round(totalTime / submissions) : 0;
    }

    static async getGlobalStats(): Promise<GlobalStats> {
        try {
            const stats = await CountryStats.aggregate([
                {
                    $group: {
                        _id: null,
                        totalSubmissions: { $sum: '$submissions' },
                        totalTime: { $sum: '$totalTime' },
                        countriesWithData: { $sum: 1 }
                    }
                }
            ]);

            const result = stats[0] || { totalSubmissions: 0, totalTime: 0, countriesWithData: 0 };

            return {
                totalSubmissions: result.totalSubmissions,
                globalAverage: this.calculateAverage(result.totalTime, result.totalSubmissions),
                countriesWithData: result.countriesWithData,
                totalCountriesAvailable: validCountries.length
            };
        } catch (error) {
            console.error('Error calculating global stats:', error);
            return {
                totalSubmissions: 0,
                globalAverage: 0,
                countriesWithData: 0,
                totalCountriesAvailable: validCountries.length
            };
        }
    }

    static async updateCountryStats(country: string, timeInSeconds: number) {
        try {
            const result = await CountryStats.findOneAndUpdate(
                { country },
                {
                    $inc: {
                        totalTime: timeInSeconds,
                        submissions: 1
                    },
                    $set: {
                        lastUpdated: new Date()
                    }
                },
                {
                    upsert: true,
                    new: true,
                    setDefaultsOnInsert: true
                }
            );

            if (!result.flag) {
                result.flag = countryFlags[country] || '🌍';
            }

            result.averageTime = this.calculateAverage(result.totalTime, result.submissions);
            await result.save();

            return result;
        } catch (error) {
            console.error('Error updating country stats:', error);
            throw error;
        }
    }
}