import express from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import airportRouter from './routes/airport.routes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();

app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/airport', airportRouter);

app.use(notFound);
app.use(errorHandler);

export default app;