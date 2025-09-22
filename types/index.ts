export interface SubmissionRequest {
    country: string;
    timeInSeconds: number;
}

export interface LeaderboardEntry {
    country: string;
    totalTime: number;
    submissions: number;
    flag: string;
    averageTime: number;
    lastUpdated: Date;
}

export interface GlobalStats {
    totalSubmissions: number;
    globalAverage: number;
    countriesWithData: number;
    totalCountriesAvailable: number;
}