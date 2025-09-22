import 'dotenv/config';

import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import routes from './routes';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(bodyParser.json());
app.use(cors());

app.use('/api', routes);

app.get('/health', async (req, res) => {
    try {
        const mongoose = require('mongoose');
        await mongoose.connection.db.admin().ping();
        res.json({
            status: 'OK',
            database: 'Connected',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(503).json({
            status: 'Error',
            database: 'Disconnected',
            timestamp: new Date().toISOString()
        });
    }
});

app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

app.use(errorHandler);

export default app;





