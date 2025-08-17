import dotenv from 'dotenv';
import app from './app.js';
import { AppDataSource } from './data-source.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

async function start() {
  try {
    await AppDataSource.initialize();
    app.listen(PORT, () => {
      console.log(`[server] listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('[server] failed to start', err);
    process.exit(1);
  }
}

start();