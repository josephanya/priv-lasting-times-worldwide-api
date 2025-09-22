import mongoose from "mongoose";
import pino from "pino";
import dotenv from 'dotenv';
import { seedInitialData } from '../utils/seedData';

dotenv.config();

const user: string = process.env.MONGO_USER || '';
const pass: string = process.env.MONGO_PASSWORD || '';

const dbURI = `mongodb+srv://${user}:${pass}@priv-health.vqehw.mongodb.net/lasting-times`;

const logger = pino();

export default (async () => {
    try {
        await mongoose.connect(dbURI);
        logger.info('Connected to database')
        await seedInitialData();
    } catch (error) {
        logger.error(error)
    }
})()