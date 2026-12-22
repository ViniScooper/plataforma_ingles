import jwt from 'jsonwebtoken';
import { executeOracleSql, col } from '../database/index.js';

export const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token não fornecido.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecret123');
    const rows = await executeOracleSql(
      'SELECT ACTIVE_TOKEN FROM ENG_USERS WHERE ID = :id',
      { id: Number(decoded.id) }
    );

    if (!rows.length || col(rows[0], 'ACTIVE_TOKEN') !== token) {
      return res.status(401).json({
        error: 'Sua sessão foi encerrada porque outra pessoa entrou nesta conta.',
        code: 'SESSION_EXPIRED',
      });
    }

    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token inválido ou expirado.', code: 'SESSION_EXPIRED' });
    }
    return res.status(503).json({ error: 'Falha ao validar sessão no Oracle ATP: ' + error.message });
  }
};

export const verifyAdmin = (req, res, next) => {
  if (req.user?.role !== 'admin' && req.user?.role !== 'teacher') {
    return res.status(403).json({ error: 'Acesso restrito a administradores e professores.' });
  }
  next();
};
