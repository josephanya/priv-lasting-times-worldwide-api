import mongoose, { Document, Schema } from 'mongoose';

export interface ISubmission extends Document {
    country: string;
    timeInSeconds: number;
    ipAddress: string;
    userAgent?: string;
    timestamp: Date;
}

const submissionSchema = new Schema({
    country: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    timeInSeconds: {
        type: Number,
        required: true,
        min: 1,
        max: 3600
    },
    ipAddress: {
        type: String,
        required: true
    },
    userAgent: String,
    timestamp: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

submissionSchema.index({ country: 1, timestamp: -1 });
submissionSchema.index({ timestamp: -1 });

export const Submission = mongoose.model<ISubmission>('Submission', submissionSchema);
