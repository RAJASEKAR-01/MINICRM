import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';
import errorHandler from './middleware/error.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use('/api', routes);
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));
app.use(errorHandler);
export default app;
