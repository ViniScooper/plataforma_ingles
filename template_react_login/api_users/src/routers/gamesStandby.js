import express from 'express';
import { verifyToken, verifyAdmin } from '../middleware/auth.js';

/**
 * Módulo de Jogos (PvP / Co-op / RPG) em STANDBY para economia máxima de RAM na VM micro.
 * - Zero Maps em memória, zero perguntas carregadas.
 * - Endpoints de polling do frontend retornam [] (HTTP 200) para não gerar erros em loop.
 * - Ações de criação/entrada retornam 503 com mensagem clara tratada pela UI.
 */
const gamesStandbyRouter = express.Router();

const STANDBY_MSG = 'Módulo de jogos está em standby para priorizar desempenho e economia de RAM.';

// Polling em background no frontend (retornam array vazio silenciosamente)
gamesStandbyRouter.get('/games/invites/pending', verifyToken, (req, res) => res.json([]));
gamesStandbyRouter.get('/games/players', verifyToken, (req, res) => res.json([]));
gamesStandbyRouter.get('/games/active', verifyToken, verifyAdmin, (req, res) => res.json([]));

// Status de sala (frontend trata 404 voltando ao menu graciosamente)
gamesStandbyRouter.get('/games/status/:roomCode', (req, res) => res.status(404).json({ error: STANDBY_MSG }));
gamesStandbyRouter.get('/games/pvp/status/:roomCode', (req, res) => res.status(404).json({ error: STANDBY_MSG }));

// Ações de sala / convites em standby
const standbyAction = (req, res) => res.status(503).json({ error: STANDBY_MSG, standby: true });

gamesStandbyRouter.post('/games/create', standbyAction);
gamesStandbyRouter.post('/games/join', standbyAction);
gamesStandbyRouter.post('/games/action', standbyAction);
gamesStandbyRouter.post('/games/leave', verifyToken, (req, res) => res.json({ message: 'Standby', standby: true }));

gamesStandbyRouter.post('/games/pvp/create', standbyAction);
gamesStandbyRouter.post('/games/pvp/join', standbyAction);
gamesStandbyRouter.post('/games/pvp/action', standbyAction);

gamesStandbyRouter.post('/games/invite', verifyToken, standbyAction);
gamesStandbyRouter.post('/games/invite/accept', verifyToken, standbyAction);
gamesStandbyRouter.post('/games/invite/decline', verifyToken, (req, res) => res.json({ message: 'Standby', standby: true }));
gamesStandbyRouter.delete('/games/active/:roomCode', verifyToken, verifyAdmin, (req, res) => res.json({ message: 'Standby', standby: true }));

export default gamesStandbyRouter;
