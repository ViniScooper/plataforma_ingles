import https from 'https';
import { URL } from 'url';

/**
 * Cliente leve Oracle Autonomous Database (ATP) via ORDS REST SQL.
 * Zero dependências nativas, zero Instant Client, zero consumo de RAM de banco na VM.
 */

export function getOrdsConfig() {
  return {
    host: (process.env.ORDS_HOST || '').trim(),
    path: (process.env.ORDS_PATH || '/ords/admin/_/sql').trim(),
    auth: (process.env.ORDS_AUTH || '').trim(),
  };
}

export function isOrdsConfigured() {
  const cfg = getOrdsConfig();
  return Boolean(cfg.host && cfg.auth);
}

/**
 * Escapa e injeta parâmetros nomeados (:key) de forma segura para o endpoint ORDS SQL.
 */
export function bindOracleSql(sqlText, binds = {}) {
  let bound = sqlText;
  // Ordena por tamanho descendente para evitar que :id substitua :id2
  const keys = Object.keys(binds).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    const val = binds[key];
    let replacement = 'NULL';
    if (val === null || val === undefined) {
      replacement = 'NULL';
    } else if (typeof val === 'number') {
      if (!Number.isFinite(val)) {
        throw new Error(`Bind numérico inválido para :${key}`);
      }
      replacement = String(val);
    } else if (typeof val === 'boolean') {
      replacement = val ? '1' : '0';
    } else if (val instanceof Date) {
      const iso = val.toISOString();
      replacement = `'${iso.replace(/'/g, "''")}'`;
    } else {
      const str = String(val);
      replacement = `'${str.replace(/'/g, "''")}'`;
    }
    const regex = new RegExp(`:${key}\\b`, 'g');
    bound = bound.replace(regex, () => replacement);
  }
  return bound;
}

/**
 * Executa uma instrução SQL (SELECT, INSERT, UPDATE, DELETE ou bloco PL/SQL) no Oracle ATP via ORDS.
 * Lança erro explícito em caso de falha SQL ou de conectividade.
 */
export function executeOracleSql(sqlText, binds = {}, timeoutMs = 10000) {
  const ords = getOrdsConfig();
  if (!ords.host || !ords.auth) {
    return Promise.reject(new Error('ORDS_HOST ou ORDS_AUTH não configurados no .env'));
  }

  const boundSql = bindOracleSql(sqlText, binds);
  const bodyBuf = Buffer.from(boundSql, 'utf8');
  const targetUrl = new URL(ords.path, ords.host);

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: targetUrl.hostname,
        port: targetUrl.port || 443,
        path: targetUrl.pathname + targetUrl.search,
        method: 'POST',
        timeout: timeoutMs,
        headers: {
          'Content-Type': 'application/sql',
          'Content-Length': bodyBuf.length,
          Authorization: `Basic ${ords.auth}`,
        },
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => {
          raw += chunk;
        });
        res.on('end', () => {
          if (res.statusCode < 200 || res.statusCode >= 300) {
            return reject(new Error(`ORDS HTTP ${res.statusCode}: ${raw.slice(0, 300)}`));
          }
          try {
            const parsed = JSON.parse(raw);
            const firstItem = parsed?.items?.[0];
            if (firstItem?.errorCode || firstItem?.errorDetails) {
              const err = new Error(firstItem.errorDetails || `ORA-${firstItem.errorCode}`);
              err.oracleErrorCode = firstItem.errorCode;
              return reject(err);
            }
            if (firstItem?.resultSet) {
              return resolve(firstItem.resultSet.items || []);
            }
            return resolve(parsed?.items || []);
          } catch (e) {
            return reject(new Error(`Falha ao parsear resposta ORDS: ${e.message}`));
          }
        });
      }
    );

    req.on('timeout', () => {
      req.destroy();
      reject(new Error(`Timeout ORDS após ${timeoutMs}ms`));
    });
    req.on('error', (err) => reject(err));
    req.write(bodyBuf);
    req.end();
  });
}

/**
 * Helper: lê campo de linha Oracle independente de maiúsculas/minúsculas.
 */
export function col(row, name) {
  if (!row) return undefined;
  if (row[name] !== undefined) return row[name];
  const lower = name.toLowerCase();
  if (row[lower] !== undefined) return row[lower];
  const upper = name.toUpperCase();
  if (row[upper] !== undefined) return row[upper];
  return undefined;
}

export function safeJsonParse(val, fallback = null) {
  if (val === null || val === undefined || val === '') return fallback;
  if (typeof val === 'object') return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

export function safeJsonStringify(val) {
  if (val === null || val === undefined) return null;
  if (typeof val === 'string') return val;
  return JSON.stringify(val);
}

/**
 * Normaliza linha de ENG_USERS para o contrato esperado pelo frontend (sem avatar/foto).
 */
export function mapUserRow(row) {
  if (!row) return null;
  return {
    id: Number(col(row, 'ID')),
    email: col(row, 'EMAIL') ?? '',
    password: col(row, 'PASSWORD'),
    name: col(row, 'NAME') ?? '',
    age: col(row, 'AGE') ?? null,
    username: col(row, 'USERNAME') ?? 'S/N',
    role: col(row, 'ROLE') ?? 'student',
    coins: Number(col(row, 'COINS') ?? 0),
    streak: Number(col(row, 'STREAK') ?? 0),
    avatar: null, // Usuário simples sem foto (economia de RAM e storage)
    activeToken: col(row, 'ACTIVE_TOKEN') ?? null,
    lastLogin: col(row, 'LAST_LOGIN') ?? null,
    lastActivity: col(row, 'LAST_ACTIVITY') ?? null,
    createdAt: col(row, 'CREATED_AT') ?? null,
    updatedAt: col(row, 'UPDATED_AT') ?? null,
  };
}

export function mapPlanRow(row) {
  if (!row) return null;
  return {
    id: Number(col(row, 'ID')),
    name: col(row, 'NAME') ?? '',
    description: col(row, 'DESCRIPTION') ?? null,
    level: col(row, 'LEVEL_NAME') ?? 'Beginner',
    price: Number(col(row, 'PRICE') ?? 0),
    hours: col(row, 'HOURS') != null ? Number(col(row, 'HOURS')) : null,
    createdAt: col(row, 'CREATED_AT') ?? null,
    updatedAt: col(row, 'UPDATED_AT') ?? null,
  };
}

export function mapExerciseRow(row) {
  if (!row) return null;
  return {
    id: Number(col(row, 'ID')),
    type: col(row, 'TYPE') ?? 'gap-fill',
    level: col(row, 'LEVEL_NAME') ?? 'Beginner',
    title: col(row, 'TITLE') ?? 'New Exercise',
    isRpg: Number(col(row, 'IS_RPG') ?? 0) === 1,
    content: safeJsonParse(col(row, 'CONTENT_JSON'), null),
    sentence: col(row, 'SENTENCE') ?? null,
    gaps: safeJsonParse(col(row, 'GAPS_JSON'), null),
    planId: Number(col(row, 'PLAN_ID')),
    createdAt: col(row, 'CREATED_AT') ?? null,
    updatedAt: col(row, 'UPDATED_AT') ?? null,
  };
}

export function mapEnrollmentRow(row) {
  if (!row) return null;
  return {
    id: Number(col(row, 'ID')),
    userId: Number(col(row, 'USER_ID')),
    planId: Number(col(row, 'PLAN_ID')),
    classesPerWeek: Number(col(row, 'CLASSES_PER_WEEK') ?? 1),
    pricePerClass: Number(col(row, 'PRICE_PER_CLASS') ?? 0),
    studentLevel: col(row, 'STUDENT_LEVEL') ?? 'Beginner',
    lessonDescription: col(row, 'LESSON_DESCRIPTION') ?? null,
    startDate: col(row, 'START_DATE') ?? null,
    status: col(row, 'STATUS') ?? 'active',
    createdAt: col(row, 'CREATED_AT') ?? null,
    updatedAt: col(row, 'UPDATED_AT') ?? null,
  };
}

export function mapStudentExerciseRow(row) {
  if (!row) return null;
  return {
    id: Number(col(row, 'ID')),
    userId: Number(col(row, 'USER_ID')),
    exerciseId: Number(col(row, 'EXERCISE_ID')),
    status: col(row, 'STATUS') ?? 'assigned',
    result: safeJsonParse(col(row, 'RESULT_JSON'), null),
    score: col(row, 'SCORE') != null ? Number(col(row, 'SCORE')) : null,
    totalQuestions: col(row, 'TOTAL_QUESTIONS') != null ? Number(col(row, 'TOTAL_QUESTIONS')) : null,
    completedAt: col(row, 'COMPLETED_AT') ?? null,
    createdAt: col(row, 'CREATED_AT') ?? null,
    updatedAt: col(row, 'UPDATED_AT') ?? null,
  };
}

export function mapAttendanceRow(row) {
  if (!row) return null;
  return {
    id: Number(col(row, 'ID')),
    userId: Number(col(row, 'USER_ID')),
    date: col(row, 'ATTENDANCE_DATE') ?? null,
    time: col(row, 'ATTENDANCE_TIME') ?? '',
    createdAt: col(row, 'CREATED_AT') ?? null,
  };
}
