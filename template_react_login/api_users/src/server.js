import express from 'express';
import cors from 'cors';
import routerV2 from './routers/router-v2.js';
import { isOrdsConfigured, ensureOracleSchema } from './database/index.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '512kb' }));

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Backend is running (Oracle ATP / Light Mode)!',
    database: isOrdsConfigured() ? 'oracle-atp-ords' : 'sqlite-local (ready-for-oracle-atp)',
    gameEngine: 'standby',
    uptimeSec: Math.round(process.uptime()),
  });
});

app.use('/api', routerV2);

// Garante tabelas ENG_* no Oracle ATP ao subir (não derruba o servidor se ORDS estiver offline)
ensureOracleSchema().catch((err) => {
  console.warn('[OracleATP] Aviso na inicialização do schema:', err.message);
});

export { app };
export default app;
