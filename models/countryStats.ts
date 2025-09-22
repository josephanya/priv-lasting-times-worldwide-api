import mongoose, { Document, Schema } from 'mongoose';

export interface ICountryStats extends Document {
    country: string;
    totalTime: number;
    submissions: number;
    flag: string;
    averageTime: number;
    lastUpdated: Date;
}

const countryStatsSchema = new Schema({
    country: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    totalTime: {
        type: Number,
        required: true,
        default: 0
    },
    submissions: {
        type: Number,
        required: true,
        default: 0
    },
    flag: {
        type: String,
        required: true
    },
    averageTime: {
        type: Number,
        required: true,
        default: 0
    },
    lastUpdated: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

countryStatsSchema.index({ averageTime: -1 });

export const CountryStats = mongoose.model<ICountryStats>('CountryStats', countryStatsSchema);
