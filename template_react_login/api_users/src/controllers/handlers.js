import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {
  executeOracleSql,
  col,
  mapUserRow,
  mapPlanRow,
  mapExerciseRow,
  mapEnrollmentRow,
  mapStudentExerciseRow,
  mapAttendanceRow,
  safeJsonStringify,
} from '../database/index.js';

const nowIso = () => new Date().toISOString();

function handleError(res, err, fallbackMsg = 'Erro interno no servidor') {
  console.error('[api_users]', err?.message || err);
  if (err?.oracleErrorCode === 1 || /ORA-00001/i.test(err?.message || '')) {
    return res.status(409).json({ error: 'Registro duplicado no banco de dados.' });
  }
  return res.status(500).json({ error: err?.message || fallbackMsg });
}

async function assignAllExercisesToUser(userId) {
  const uid = Number(userId);
  const ts = nowIso();
  await executeOracleSql(
    `INSERT INTO ENG_STUDENT_EXERCISES (USER_ID, EXERCISE_ID, STATUS, CREATED_AT, UPDATED_AT)
     SELECT :userId, e.ID, 'assigned', :ts, :ts
     FROM ENG_EXERCISES e
     WHERE NOT EXISTS (
       SELECT 1 FROM ENG_STUDENT_EXERCISES se
       WHERE se.USER_ID = :userId AND se.EXERCISE_ID = e.ID
     )`,
    { userId: uid, ts },
    20000
  );
}

// =============================================================================
// 1. AUTH & USERS (Usuário simples sem foto/avatar)
// =============================================================================

export const signUp = async (req, res) => {
  try {
    const { email, password, username, age, name, role } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'E-mail e senha são obrigatórios.' });
    }
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanUsername = String(username || cleanEmail.split('@')[0]).trim().slice(0, 60);

    const existing = await executeOracleSql(
      'SELECT ID FROM ENG_USERS WHERE LOWER(EMAIL) = :email OR LOWER(USERNAME) = :username',
      { email: cleanEmail, username: cleanUsername.toLowerCase() }
    );
    if (existing.length > 0) {
      return res.status(409).json({ error: 'E-mail ou nome de usuário já cadastrado.' });
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);
    const ts = nowIso();
    const userRole = role === 'admin' ? 'admin' : role === 'teacher' ? 'teacher' : 'student';

    await executeOracleSql(
      `INSERT INTO ENG_USERS (EMAIL, PASSWORD, NAME, AGE, USERNAME, ROLE, COINS, STREAK, CREATED_AT, UPDATED_AT)
       VALUES (:email, :password, :name, :age, :username, :role, 0, 0, :ts, :ts)`,
      {
        email: cleanEmail,
        password: hashedPassword,
        name: name ? String(name).trim() : cleanUsername,
        age: age != null ? String(age) : null,
        username: cleanUsername,
        role: userRole,
        ts,
      }
    );

    const createdRows = await executeOracleSql(
      'SELECT * FROM ENG_USERS WHERE LOWER(EMAIL) = :email',
      { email: cleanEmail }
    );
    const user = mapUserRow(createdRows[0]);

    if (user && user.role === 'student') {
      await assignAllExercisesToUser(user.id).catch(() => {});
    }

    return res.status(201).json({
      message: 'Usuário criado com sucesso!',
      user: { id: user.id, name: user.name, email: user.email, username: user.username, role: user.role },
    });
  } catch (err) {
    return handleError(res, err, 'Erro ao cadastrar usuário');
  }
};

export const signIn = async (req, res) => {
  try {
    const { email, username, password } = req.body || {};
    if ((!email && !username) || !password) {
      return res.status(400).json({ error: 'Informe e-mail/usuário e senha.' });
    }

    const identifier = String(email || username).trim().toLowerCase();
    const rows = await executeOracleSql(
      'SELECT * FROM ENG_USERS WHERE LOWER(EMAIL) = :id OR LOWER(USERNAME) = :id',
      { id: identifier }
    );
    if (!rows.length) {
      return res.status(401).json({ error: 'Credenciais inválidas.' });
    }

    const user = mapUserRow(rows[0]);
    const valid = await bcrypt.compare(String(password), user.password || '');
    if (!valid) {
      return res.status(401).json({ error: 'Credenciais inválidas.' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      process.env.JWT_SECRET || 'supersecret123',
      { expiresIn: '24h' }
    );

    const ts = nowIso();
    await executeOracleSql(
      'UPDATE ENG_USERS SET ACTIVE_TOKEN = :token, LAST_LOGIN = :ts, UPDATED_AT = :ts WHERE ID = :id',
      { token, ts, id: user.id }
    );

    return res.json({
      message: 'Login realizado com sucesso!',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        username: user.username,
        role: user.role,
        avatar: null,
      },
    });
  } catch (err) {
    return handleError(res, err, 'Erro ao realizar login');
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const rows = await executeOracleSql(
      `SELECT u.ID, u.EMAIL, u.NAME, u.AGE, u.USERNAME, u.ROLE, u.COINS, u.STREAK,
              u.LAST_LOGIN, u.LAST_ACTIVITY, u.CREATED_AT, m.META_JSON
       FROM ENG_USERS u
       LEFT JOIN ENG_STUDENT_META m ON m.USER_ID = u.ID
       ORDER BY u.ID ASC`
    );
    const users = rows.map((r) => {
      const u = mapUserRow(r);
      delete u.password;
      delete u.activeToken;
      let parsedMeta = {};
      try {
        const raw = col(r, 'META_JSON');
        if (raw) parsedMeta = typeof raw === 'string' ? JSON.parse(raw) : raw;
      } catch {}
      u.accessPlan = parsedMeta.accessPlan || 'complete_c2';
      u.accessExpiresAt = parsedMeta.accessExpiresAt || '';
      return u;
    });
    return res.json(users);
  } catch (err) {
    return handleError(res, err);
  }
};

export const getStudentRanking = async (req, res) => {
  try {
    const rows = await executeOracleSql(
      `SELECT ID, NAME, USERNAME, COINS, STREAK
       FROM ENG_USERS
       WHERE ROLE = 'student'
       ORDER BY COINS DESC, STREAK DESC, ID ASC`
    );
    return res.json(
      rows.map((r) => ({
        id: Number(col(r, 'ID')),
        name: col(r, 'NAME') ?? '',
        username: col(r, 'USERNAME') ?? 'S/N',
        coins: Number(col(r, 'COINS') ?? 0),
        streak: Number(col(r, 'STREAK') ?? 0),
        avatar: null,
      }))
    );
  } catch (err) {
    return handleError(res, err);
  }
};

export const getUserById = async (req, res) => {
  try {
    const targetId = Number(req.params.id);
    if (!Number.isInteger(targetId)) return res.status(400).json({ error: 'ID inválido.' });

    const rows = await executeOracleSql('SELECT * FROM ENG_USERS WHERE ID = :id', { id: targetId });
    if (!rows.length) return res.status(404).json({ error: 'Usuário não encontrado.' });

    const user = mapUserRow(rows[0]);
    let { coins, streak } = user;
    let message = null;
    const now = new Date();

    if (user.lastActivity) {
      const diffDays = Math.floor((now.getTime() - new Date(user.lastActivity).getTime()) / 86400000);
      if (diffDays > 1 && streak > 0) {
        streak = 0;
      }
      if (diffDays >= 7 && coins > 0) {
        const weeks = Math.floor(diffDays / 7);
        const penalty = Math.min(coins, weeks);
        coins -= penalty;
        message = `Você ficou ${diffDays} dias sem praticar (-${penalty} moeda(s)).`;
      }
    }

    const ts = now.toISOString();
    await executeOracleSql(
      'UPDATE ENG_USERS SET COINS = :coins, STREAK = :streak, LAST_LOGIN = :ts, UPDATED_AT = :ts WHERE ID = :id',
      { coins, streak, ts, id: targetId }
    );

    return res.json({
      id: user.id,
      email: user.email,
      name: user.name,
      age: user.age,
      username: user.username,
      role: user.role,
      coins,
      streak,
      avatar: null,
      lastLogin: ts,
      lastActivity: user.lastActivity,
      createdAt: user.createdAt,
      message,
    });
  } catch (err) {
    return handleError(res, err);
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'E-mail e senha são obrigatórios.' });

    const cleanEmail = String(email).trim().toLowerCase();
    const baseUser = cleanEmail.split('@')[0].slice(0, 48);
    const username = `${baseUser}_${Date.now().toString().slice(-4)}`;
    const hashedPassword = await bcrypt.hash(String(password), 10);
    const ts = nowIso();
    let userRole = 'student';
    if (role === 'admin' || role === 'teacher') {
      if (req.user?.role !== 'admin') {
        return res.status(403).json({ error: 'Apenas administradores podem cadastrar professores ou admins.' });
      }
      userRole = role;
    }

    await executeOracleSql(
      `INSERT INTO ENG_USERS (EMAIL, PASSWORD, NAME, USERNAME, ROLE, COINS, STREAK, CREATED_AT, UPDATED_AT)
       VALUES (:email, :password, :name, :username, :role, 0, 0, :ts, :ts)`,
      {
        email: cleanEmail,
        password: hashedPassword,
        name: name ? String(name).trim() : baseUser,
        username,
        role: userRole,
        ts,
      }
    );

    const rows = await executeOracleSql('SELECT * FROM ENG_USERS WHERE LOWER(EMAIL) = :email', { email: cleanEmail });
    const user = mapUserRow(rows[0]);
    if (user && user.role === 'student') {
      await assignAllExercisesToUser(user.id).catch(() => {});
    }

    return res.status(201).json({
      message: 'Usuário criado com sucesso!',
      user: { id: user.id, name: user.name, email: user.email, username: user.username, role: user.role },
    });
  } catch (err) {
    return handleError(res, err);
  }
};

export const updateUser = async (req, res) => {
  try {
    const targetId = Number(req.params.id);
    if (!Number.isInteger(targetId)) return res.status(400).json({ error: 'ID inválido.' });

    // Segurança: apenas admin/teacher ou o próprio usuário
    const isStaff = req.user?.role === 'admin' || req.user?.role === 'teacher';
    if (!isStaff && Number(req.user?.id) !== targetId) {
      return res.status(403).json({ error: 'Sem permissão para alterar este usuário.' });
    }
    if (req.user?.role === 'teacher' && Number(req.user?.id) !== targetId) {
      const targetRows = await executeOracleSql('SELECT ROLE FROM ENG_USERS WHERE ID = :id', { id: targetId });
      const targetRole = targetRows.length ? String(col(targetRows[0], 'ROLE') || '') : '';
      if (targetRole !== 'student') {
        return res.status(403).json({ error: 'Professores só podem editar contas de alunos.' });
      }
    }

    const { name, email, password, age, username, coins, streak, lastActivity } = req.body || {};
    const sets = [];
    const binds = { id: targetId, updatedAt: nowIso() };

    if (name !== undefined) { sets.push('NAME = :name'); binds.name = String(name).trim(); }
    if (email !== undefined && isStaff) {
      sets.push('EMAIL = :email');
      binds.email = String(email).trim().toLowerCase();
    }
    if (age !== undefined) { sets.push('AGE = :age'); binds.age = age != null ? String(age) : null; }
    if (username !== undefined) { sets.push('USERNAME = :username'); binds.username = String(username).trim().slice(0, 60); }
    if (coins !== undefined && Number.isFinite(Number(coins))) { sets.push('COINS = :coins'); binds.coins = Number(coins); }
    if (streak !== undefined && Number.isFinite(Number(streak))) { sets.push('STREAK = :streak'); binds.streak = Number(streak); }
    if (lastActivity !== undefined) { sets.push('LAST_ACTIVITY = :lastActivity'); binds.lastActivity = lastActivity ? String(lastActivity) : null; }
    if (password) {
      sets.push('PASSWORD = :password');
      binds.password = await bcrypt.hash(String(password), 10);
    }

    // avatar é intencionalmente ignorado (usuário simples sem foto)
    sets.push('UPDATED_AT = :updatedAt');

    await executeOracleSql(`UPDATE ENG_USERS SET ${sets.join(', ')} WHERE ID = :id`, binds);

    const rows = await executeOracleSql('SELECT * FROM ENG_USERS WHERE ID = :id', { id: targetId });
    if (!rows.length) return res.status(404).json({ error: 'Usuário não encontrado.' });
    const u = mapUserRow(rows[0]);

    return res.json({
      message: 'Usuário atualizado com sucesso!',
      user: {
        id: u.id,
        name: u.name,
        email: u.email,
        username: u.username,
        coins: u.coins,
        streak: u.streak,
        avatar: null,
      },
    });
  } catch (err) {
    return handleError(res, err);
  }
};

export const deleteUser = async (req, res) => {
  try {
    const targetId = Number(req.params.id);
    if (!Number.isInteger(targetId)) return res.status(400).json({ error: 'ID inválido.' });
    if (Number(req.user?.id) === targetId) {
      return res.status(400).json({ error: 'Você não pode excluir sua própria conta.' });
    }
    if (req.user?.role === 'teacher') {
      const targetRows = await executeOracleSql('SELECT ROLE FROM ENG_USERS WHERE ID = :id', { id: targetId });
      const targetRole = targetRows.length ? String(col(targetRows[0], 'ROLE') || '') : '';
      if (targetRole !== 'student') {
        return res.status(403).json({ error: 'Professores só podem excluir contas de alunos.' });
      }
    }
    await executeOracleSql('DELETE FROM ENG_USERS WHERE ID = :id', { id: targetId });
    return res.json({ message: 'User deleted successfully' });
  } catch (err) {
    return handleError(res, err);
  }
};

// =============================================================================
// 2. PLANS
// =============================================================================

export const getAllPlans = async (req, res) => {
  try {
    const rows = await executeOracleSql('SELECT * FROM ENG_PLANS ORDER BY ID ASC');
    return res.json(rows.map(mapPlanRow));
  } catch (err) {
    return handleError(res, err);
  }
};

export const createPlan = async (req, res) => {
  try {
    const { name, description, level, price, hours } = req.body || {};
    if (!name || !level) return res.status(400).json({ error: 'Nome e nível do plano são obrigatórios.' });

    const ts = nowIso();
    await executeOracleSql(
      `INSERT INTO ENG_PLANS (NAME, DESCRIPTION, LEVEL_NAME, PRICE, HOURS, CREATED_AT, UPDATED_AT)
       VALUES (:name, :description, :levelName, :price, :hours, :ts, :ts)`,
      {
        name: String(name).trim(),
        description: description ? String(description) : null,
        levelName: String(level).trim(),
        price: Number(price ?? 0),
        hours: hours != null ? Number(hours) : null,
        ts,
      }
    );

    const rows = await executeOracleSql('SELECT * FROM ENG_PLANS ORDER BY ID DESC FETCH FIRST 1 ROWS ONLY');
    return res.status(201).json({ message: 'Plano criado!', plan: mapPlanRow(rows[0]) });
  } catch (err) {
    return handleError(res, err);
  }
};

export const updatePlan = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, description, level, price, hours } = req.body || {};
    const sets = ['UPDATED_AT = :ts'];
    const binds = { id, ts: nowIso() };
    if (name !== undefined) { sets.push('NAME = :name'); binds.name = String(name).trim(); }
    if (description !== undefined) { sets.push('DESCRIPTION = :description'); binds.description = description; }
    if (level !== undefined) { sets.push('LEVEL_NAME = :levelName'); binds.levelName = String(level).trim(); }
    if (price !== undefined) { sets.push('PRICE = :price'); binds.price = Number(price); }
    if (hours !== undefined) { sets.push('HOURS = :hours'); binds.hours = hours != null ? Number(hours) : null; }

    await executeOracleSql(`UPDATE ENG_PLANS SET ${sets.join(', ')} WHERE ID = :id`, binds);
    const rows = await executeOracleSql('SELECT * FROM ENG_PLANS WHERE ID = :id', { id });
    return res.json({ message: 'Plano atualizado!', plan: mapPlanRow(rows[0]) });
  } catch (err) {
    return handleError(res, err);
  }
};

export const deletePlan = async (req, res) => {
  try {
    const id = Number(req.params.id);
    await executeOracleSql('DELETE FROM ENG_PLANS WHERE ID = :id', { id });
    return res.json({ message: 'Plano removido com sucesso!' });
  } catch (err) {
    return handleError(res, err);
  }
};

// =============================================================================
// 3. EXERCISES
// =============================================================================

export const getExercises = async (req, res) => {
  try {
    const { level, type } = req.query || {};
    const where = [];
    const binds = {};
    if (level) { where.push('LEVEL_NAME = :levelName'); binds.levelName = String(level); }
    if (type) { where.push('TYPE = :type'); binds.type = String(type); }
    const sql = `SELECT * FROM ENG_EXERCISES ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY ID ASC`;
    const rows = await executeOracleSql(sql, binds);
    return res.json(rows.map(mapExerciseRow));
  } catch (err) {
    return handleError(res, err);
  }
};

export const createExercise = async (req, res) => {
  try {
    const { level, planId, type = 'gap-fill', title = 'New Exercise', isRpg = false, content, sentence, gaps } = req.body || {};
    if (!level || !planId) return res.status(400).json({ error: 'level e planId são obrigatórios.' });

    const ts = nowIso();
    await executeOracleSql(
      `INSERT INTO ENG_EXERCISES (TYPE, LEVEL_NAME, TITLE, IS_RPG, CONTENT_JSON, SENTENCE, GAPS_JSON, PLAN_ID, CREATED_AT, UPDATED_AT)
       VALUES (:type, :levelName, :title, :isRpg, :contentJson, :sentence, :gapsJson, :planId, :ts, :ts)`,
      {
        type: String(type),
        levelName: String(level),
        title: String(title),
        isRpg: isRpg ? 1 : 0,
        contentJson: safeJsonStringify(content),
        sentence: sentence != null ? String(sentence) : null,
        gapsJson: safeJsonStringify(gaps),
        planId: Number(planId),
        ts,
      }
    );

    const rows = await executeOracleSql('SELECT * FROM ENG_EXERCISES ORDER BY ID DESC FETCH FIRST 1 ROWS ONLY');
    return res.status(201).json({ message: 'Exercício criado!', exercise: mapExerciseRow(rows[0]) });
  } catch (err) {
    return handleError(res, err);
  }
};

export const updateExercise = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { type, title, level, content, isRpg } = req.body || {};
    const sets = ['UPDATED_AT = :ts'];
    const binds = { id, ts: nowIso() };
    if (type !== undefined) { sets.push('TYPE = :type'); binds.type = String(type); }
    if (title !== undefined) { sets.push('TITLE = :title'); binds.title = String(title); }
    if (level !== undefined) { sets.push('LEVEL_NAME = :levelName'); binds.levelName = String(level); }
    if (content !== undefined) { sets.push('CONTENT_JSON = :contentJson'); binds.contentJson = safeJsonStringify(content); }
    if (isRpg !== undefined) { sets.push('IS_RPG = :isRpg'); binds.isRpg = isRpg ? 1 : 0; }

    await executeOracleSql(`UPDATE ENG_EXERCISES SET ${sets.join(', ')} WHERE ID = :id`, binds);
    const rows = await executeOracleSql('SELECT * FROM ENG_EXERCISES WHERE ID = :id', { id });
    return res.json({ message: 'Exercício atualizado!', exercise: mapExerciseRow(rows[0]) });
  } catch (err) {
    return handleError(res, err);
  }
};

export const deleteExercise = async (req, res) => {
  try {
    const id = Number(req.params.id);
    await executeOracleSql('DELETE FROM ENG_EXERCISES WHERE ID = :id', { id });
    return res.json({ message: 'Exercício removido!' });
  } catch (err) {
    return handleError(res, err);
  }
};

export const deleteAllExercises = async (req, res) => {
  try {
    await executeOracleSql('DELETE FROM ENG_EXERCISES');
    return res.json({ message: 'Todos os exercícios foram removidos!' });
  } catch (err) {
    return handleError(res, err);
  }
};

export const importExercises = async (req, res) => {
  try {
    const { exercises, planId, level = 'Beginner' } = req.body || {};
    const list = Array.isArray(exercises) ? exercises : exercises ? [exercises] : [];
    if (!list.length || !planId) {
      return res.status(400).json({ error: 'Lista de exercícios e planId são obrigatórios.' });
    }

    const ts = nowIso();
    let count = 0;
    for (const ex of list) {
      await executeOracleSql(
        `INSERT INTO ENG_EXERCISES (TYPE, LEVEL_NAME, TITLE, IS_RPG, CONTENT_JSON, SENTENCE, GAPS_JSON, PLAN_ID, CREATED_AT, UPDATED_AT)
         VALUES (:type, :levelName, :title, :isRpg, :contentJson, :sentence, :gapsJson, :planId, :ts, :ts)`,
        {
          type: String(ex.type || 'gap-fill'),
          levelName: String(ex.level || level),
          title: String(ex.title || 'Imported Exercise'),
          isRpg: ex.isRpg ? 1 : 0,
          contentJson: safeJsonStringify(ex.content ?? ex),
          sentence: ex.sentence != null ? String(ex.sentence) : null,
          gapsJson: safeJsonStringify(ex.gaps ?? null),
          planId: Number(planId),
          ts,
        }
      );
      count++;
    }
    return res.status(201).json({ message: `${count} exercício(s) importado(s) no Oracle ATP!`, count });
  } catch (err) {
    return handleError(res, err);
  }
};

export const checkExerciseAnswer = async (req, res) => {
  try {
    const { exerciseId, answer } = req.body || {};
    const rows = await executeOracleSql('SELECT * FROM ENG_EXERCISES WHERE ID = :id', { id: Number(exerciseId) });
    if (!rows.length) return res.status(404).json({ error: 'Exercício não encontrado.' });
    const ex = mapExerciseRow(rows[0]);
    return res.json({ checked: true, exerciseId: ex.id, received: answer });
  } catch (err) {
    return handleError(res, err);
  }
};

// =============================================================================
// 4. ENROLLMENTS
// =============================================================================

export const createEnrollment = async (req, res) => {
  try {
    const { userId, planId, classesPerWeek = 1, pricePerClass = 0, studentLevel = 'Beginner', lessonDescription, startDate } = req.body || {};
    if (!userId || !planId) return res.status(400).json({ error: 'userId e planId são obrigatórios.' });

    const ts = nowIso();
    await executeOracleSql(
      `INSERT INTO ENG_ENROLLMENTS (USER_ID, PLAN_ID, CLASSES_PER_WEEK, PRICE_PER_CLASS, STUDENT_LEVEL, LESSON_DESCRIPTION, START_DATE, STATUS, CREATED_AT, UPDATED_AT)
       VALUES (:userId, :planId, :classesPerWeek, :pricePerClass, :studentLevel, :lessonDescription, :startDate, 'active', :ts, :ts)`,
      {
        userId: Number(userId),
        planId: Number(planId),
        classesPerWeek: Number(classesPerWeek),
        pricePerClass: Number(pricePerClass),
        studentLevel: String(studentLevel),
        lessonDescription: lessonDescription ? String(lessonDescription) : null,
        startDate: startDate ? String(startDate) : ts,
        ts,
      }
    );

    const rows = await executeOracleSql(
      'SELECT * FROM ENG_ENROLLMENTS WHERE USER_ID = :userId AND PLAN_ID = :planId',
      { userId: Number(userId), planId: Number(planId) }
    );
    return res.status(201).json({ message: 'Matrícula criada!', enrollment: mapEnrollmentRow(rows[0]) });
  } catch (err) {
    return handleError(res, err);
  }
};

export const getAllEnrollments = async (req, res) => {
  try {
    const rows = await executeOracleSql(
      `SELECT e.*,
              u.NAME AS U_NAME, u.EMAIL AS U_EMAIL, u.USERNAME AS U_USERNAME, u.ROLE AS U_ROLE,
              p.NAME AS P_NAME, p.LEVEL_NAME AS P_LEVEL, p.PRICE AS P_PRICE, p.HOURS AS P_HOURS
       FROM ENG_ENROLLMENTS e
       JOIN ENG_USERS u ON u.ID = e.USER_ID
       JOIN ENG_PLANS p ON p.ID = e.PLAN_ID
       ORDER BY e.ID DESC`
    );
    return res.json(
      rows.map((r) => ({
        ...mapEnrollmentRow(r),
        user: {
          id: Number(col(r, 'USER_ID')),
          name: col(r, 'U_NAME'),
          email: col(r, 'U_EMAIL'),
          username: col(r, 'U_USERNAME'),
          role: col(r, 'U_ROLE'),
          avatar: null,
        },
        plan: {
          id: Number(col(r, 'PLAN_ID')),
          name: col(r, 'P_NAME'),
          level: col(r, 'P_LEVEL'),
          price: Number(col(r, 'P_PRICE') ?? 0),
          hours: col(r, 'P_HOURS') != null ? Number(col(r, 'P_HOURS')) : null,
        },
      }))
    );
  } catch (err) {
    return handleError(res, err);
  }
};

export const getEnrollmentsByUser = async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    const rows = await executeOracleSql(
      `SELECT e.*, p.NAME AS P_NAME, p.LEVEL_NAME AS P_LEVEL, p.PRICE AS P_PRICE, p.HOURS AS P_HOURS
       FROM ENG_ENROLLMENTS e
       JOIN ENG_PLANS p ON p.ID = e.PLAN_ID
       WHERE e.USER_ID = :userId
       ORDER BY e.ID DESC`,
      { userId }
    );
    return res.json(
      rows.map((r) => ({
        ...mapEnrollmentRow(r),
        plan: {
          id: Number(col(r, 'PLAN_ID')),
          name: col(r, 'P_NAME'),
          level: col(r, 'P_LEVEL'),
          price: Number(col(r, 'P_PRICE') ?? 0),
          hours: col(r, 'P_HOURS') != null ? Number(col(r, 'P_HOURS')) : null,
        },
      }))
    );
  } catch (err) {
    return handleError(res, err);
  }
};

export const updateEnrollment = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { classesPerWeek, pricePerClass, studentLevel, lessonDescription, startDate, status } = req.body || {};
    const sets = ['UPDATED_AT = :ts'];
    const binds = { id, ts: nowIso() };
    if (classesPerWeek !== undefined) { sets.push('CLASSES_PER_WEEK = :classesPerWeek'); binds.classesPerWeek = Number(classesPerWeek); }
    if (pricePerClass !== undefined) { sets.push('PRICE_PER_CLASS = :pricePerClass'); binds.pricePerClass = Number(pricePerClass); }
    if (studentLevel !== undefined) { sets.push('STUDENT_LEVEL = :studentLevel'); binds.studentLevel = String(studentLevel); }
    if (lessonDescription !== undefined) { sets.push('LESSON_DESCRIPTION = :lessonDescription'); binds.lessonDescription = lessonDescription; }
    if (startDate !== undefined) { sets.push('START_DATE = :startDate'); binds.startDate = String(startDate); }
    if (status !== undefined) { sets.push('STATUS = :status'); binds.status = String(status); }

    await executeOracleSql(`UPDATE ENG_ENROLLMENTS SET ${sets.join(', ')} WHERE ID = :id`, binds);
    const rows = await executeOracleSql('SELECT * FROM ENG_ENROLLMENTS WHERE ID = :id', { id });
    return res.json({ message: 'Matrícula atualizada!', enrollment: mapEnrollmentRow(rows[0]) });
  } catch (err) {
    return handleError(res, err);
  }
};

export const deleteEnrollment = async (req, res) => {
  try {
    await executeOracleSql(
      'DELETE FROM ENG_ENROLLMENTS WHERE USER_ID = :userId AND PLAN_ID = :planId',
      { userId: Number(req.params.userId), planId: Number(req.params.planId) }
    );
    return res.json({ message: 'Matrícula removida!' });
  } catch (err) {
    return handleError(res, err);
  }
};

// =============================================================================
// 5. ASSIGNMENTS & PROGRESS
// =============================================================================

export const assignExercise = async (req, res) => {
  try {
    const { userId, exerciseId } = req.body || {};
    if (!userId || !exerciseId) return res.status(400).json({ error: 'userId e exerciseId são obrigatórios.' });

    const ts = nowIso();
    await executeOracleSql(
      `INSERT INTO ENG_STUDENT_EXERCISES (USER_ID, EXERCISE_ID, STATUS, CREATED_AT, UPDATED_AT)
       VALUES (:userId, :exerciseId, 'assigned', :ts, :ts)`,
      { userId: Number(userId), exerciseId: Number(exerciseId), ts }
    );
    const rows = await executeOracleSql(
      'SELECT * FROM ENG_STUDENT_EXERCISES WHERE USER_ID = :userId AND EXERCISE_ID = :exerciseId',
      { userId: Number(userId), exerciseId: Number(exerciseId) }
    );
    return res.status(201).json({ message: 'Exercício atribuído!', assignment: mapStudentExerciseRow(rows[0]) });
  } catch (err) {
    return handleError(res, err);
  }
};

export const getStudentProgress = async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    const rows = await executeOracleSql(
      `SELECT se.*,
              ex.TYPE AS EX_TYPE, ex.LEVEL_NAME AS EX_LEVEL, ex.TITLE AS EX_TITLE,
              ex.IS_RPG AS EX_IS_RPG, ex.CONTENT_JSON AS EX_CONTENT, ex.SENTENCE AS EX_SENTENCE,
              ex.GAPS_JSON AS EX_GAPS, ex.PLAN_ID AS EX_PLAN_ID
       FROM ENG_STUDENT_EXERCISES se
       JOIN ENG_EXERCISES ex ON ex.ID = se.EXERCISE_ID
       WHERE se.USER_ID = :userId
       ORDER BY se.ID ASC`,
      { userId }
    );
    return res.json(
      rows.map((r) => ({
        ...mapStudentExerciseRow(r),
        exercise: mapExerciseRow({
          ID: col(r, 'EXERCISE_ID'),
          TYPE: col(r, 'EX_TYPE'),
          LEVEL_NAME: col(r, 'EX_LEVEL'),
          TITLE: col(r, 'EX_TITLE'),
          IS_RPG: col(r, 'EX_IS_RPG'),
          CONTENT_JSON: col(r, 'EX_CONTENT'),
          SENTENCE: col(r, 'EX_SENTENCE'),
          GAPS_JSON: col(r, 'EX_GAPS'),
          PLAN_ID: col(r, 'EX_PLAN_ID'),
        }),
      }))
    );
  } catch (err) {
    return handleError(res, err);
  }
};

export const updateExerciseStatus = async (req, res) => {
  try {
    const { userId, exerciseId, status = 'completed', result, score, totalQuestions } = req.body || {};
    if (!userId || !exerciseId) return res.status(400).json({ error: 'userId e exerciseId são obrigatórios.' });

    const ts = nowIso();
    const completedAt = status === 'completed' ? ts : null;

    await executeOracleSql(
      `UPDATE ENG_STUDENT_EXERCISES
       SET STATUS = :status,
           RESULT_JSON = :resultJson,
           SCORE = :score,
           TOTAL_QUESTIONS = :totalQuestions,
           COMPLETED_AT = :completedAt,
           UPDATED_AT = :ts
       WHERE USER_ID = :userId AND EXERCISE_ID = :exerciseId`,
      {
        status: String(status),
        resultJson: safeJsonStringify(result),
        score: score != null ? Number(score) : null,
        totalQuestions: totalQuestions != null ? Number(totalQuestions) : null,
        completedAt,
        ts,
        userId: Number(userId),
        exerciseId: Number(exerciseId),
      }
    );

    if (status === 'completed') {
      const uRows = await executeOracleSql('SELECT * FROM ENG_USERS WHERE ID = :id', { id: Number(userId) });
      if (uRows.length) {
        const u = mapUserRow(uRows[0]);
        const todayStr = ts.slice(0, 10);
        const lastStr = u.lastActivity ? String(u.lastActivity).slice(0, 10) : null;
        const isNewDay = lastStr !== todayStr;
        const nextCoins = u.coins + (isNewDay ? 2 : 1);
        const nextStreak = isNewDay ? u.streak + 1 : Math.max(u.streak, 1);

        await executeOracleSql(
          'UPDATE ENG_USERS SET COINS = :coins, STREAK = :streak, LAST_ACTIVITY = :ts, UPDATED_AT = :ts WHERE ID = :id',
          { coins: nextCoins, streak: nextStreak, ts, id: u.id }
        );
      }
    }

    const updatedRows = await executeOracleSql(
      'SELECT * FROM ENG_STUDENT_EXERCISES WHERE USER_ID = :userId AND EXERCISE_ID = :exerciseId',
      { userId: Number(userId), exerciseId: Number(exerciseId) }
    );
    return res.json({ message: 'Progresso atualizado!', update: mapStudentExerciseRow(updatedRows[0]) });
  } catch (err) {
    return handleError(res, err);
  }
};

export const resetExerciseStatus = async (req, res) => {
  try {
    const { userId, exerciseId } = req.body || {};
    await executeOracleSql(
      `UPDATE ENG_STUDENT_EXERCISES
       SET STATUS = 'assigned', RESULT_JSON = NULL, SCORE = NULL, TOTAL_QUESTIONS = NULL, COMPLETED_AT = NULL, UPDATED_AT = :ts
       WHERE USER_ID = :userId AND EXERCISE_ID = :exerciseId`,
      { ts: nowIso(), userId: Number(userId), exerciseId: Number(exerciseId) }
    );
    return res.json({ message: 'Exercício resetado com sucesso!' });
  } catch (err) {
    return handleError(res, err);
  }
};

export const deleteAllProgress = async (req, res) => {
  try {
    await executeOracleSql('DELETE FROM ENG_STUDENT_EXERCISES');
    return res.json({ message: 'Todo o progresso foi limpo!' });
  } catch (err) {
    return handleError(res, err);
  }
};

// =============================================================================
// 6. ATTENDANCE
// =============================================================================

export const createAttendance = async (req, res) => {
  try {
    const { userId, date, time } = req.body || {};
    if (!userId || !date || !time) return res.status(400).json({ error: 'userId, date e time são obrigatórios.' });

    const ts = nowIso();
    await executeOracleSql(
      `INSERT INTO ENG_ATTENDANCES (USER_ID, ATTENDANCE_DATE, ATTENDANCE_TIME, CREATED_AT)
       VALUES (:userId, :dateStr, :timeStr, :ts)`,
      { userId: Number(userId), dateStr: String(date), timeStr: String(time), ts }
    );
    const rows = await executeOracleSql('SELECT * FROM ENG_ATTENDANCES ORDER BY ID DESC FETCH FIRST 1 ROWS ONLY');
    return res.status(201).json({ message: 'Frequência registrada!', attendance: mapAttendanceRow(rows[0]) });
  } catch (err) {
    return handleError(res, err);
  }
};

export const getAllAttendance = async (req, res) => {
  try {
    const rows = await executeOracleSql(
      `SELECT a.*, u.NAME AS U_NAME, u.EMAIL AS U_EMAIL, u.USERNAME AS U_USERNAME
       FROM ENG_ATTENDANCES a
       JOIN ENG_USERS u ON u.ID = a.USER_ID
       ORDER BY a.ATTENDANCE_DATE DESC, a.ID DESC`
    );
    return res.json(
      rows.map((r) => ({
        ...mapAttendanceRow(r),
        user: {
          id: Number(col(r, 'USER_ID')),
          name: col(r, 'U_NAME'),
          email: col(r, 'U_EMAIL'),
          username: col(r, 'U_USERNAME'),
          avatar: null,
        },
      }))
    );
  } catch (err) {
    return handleError(res, err);
  }
};

export const getAttendanceByUser = async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    const rows = await executeOracleSql(
      'SELECT * FROM ENG_ATTENDANCES WHERE USER_ID = :userId ORDER BY ATTENDANCE_DATE DESC, ID DESC',
      { userId }
    );
    return res.json(rows.map(mapAttendanceRow));
  } catch (err) {
    return handleError(res, err);
  }
};

export const updateAttendance = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { userId, date, time } = req.body || {};
    const sets = [];
    const binds = { id };
    if (userId !== undefined) { sets.push('USER_ID = :userId'); binds.userId = Number(userId); }
    if (date !== undefined) { sets.push('ATTENDANCE_DATE = :dateStr'); binds.dateStr = String(date); }
    if (time !== undefined) { sets.push('ATTENDANCE_TIME = :timeStr'); binds.timeStr = String(time); }

    if (sets.length) {
      await executeOracleSql(`UPDATE ENG_ATTENDANCES SET ${sets.join(', ')} WHERE ID = :id`, binds);
    }
    const rows = await executeOracleSql('SELECT * FROM ENG_ATTENDANCES WHERE ID = :id', { id });
    return res.json({ message: 'Frequência atualizada!', attendance: mapAttendanceRow(rows[0]) });
  } catch (err) {
    return handleError(res, err);
  }
};

export const deleteAttendance = async (req, res) => {
  try {
    const id = Number(req.params.id);
    await executeOracleSql('DELETE FROM ENG_ATTENDANCES WHERE ID = :id', { id });
    return res.json({ message: 'Frequência removida!' });
  } catch (err) {
    return handleError(res, err);
  }
};

// =============================================================================
// 7. ASSIGN ALL & STUDENT META (CERTIFICADOS, NIVELAMENTO, SLIDES, CADERNO DE ERROS)
// =============================================================================

export const assignAllToStudent = async (req, res) => {
  try {
    const { userId } = req.body || {};
    if (!userId) return res.status(400).json({ error: 'userId é obrigatório.' });
    await assignAllExercisesToUser(Number(userId));
    const countRows = await executeOracleSql(
      'SELECT COUNT(*) AS TOTAL FROM ENG_STUDENT_EXERCISES WHERE USER_ID = :userId',
      { userId: Number(userId) }
    );
    const total = Number(countRows[0]?.total ?? countRows[0]?.TOTAL ?? 0);
    return res.json({ message: 'Trilha completa atribuída com sucesso!', totalAssigned: total });
  } catch (err) {
    return handleError(res, err);
  }
};

export const getStudentMeta = async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    if (!Number.isInteger(userId)) return res.status(400).json({ error: 'ID inválido.' });
    const isStaff = req.user?.role === 'admin' || req.user?.role === 'teacher';
    if (!isStaff && Number(req.user?.id) !== userId) {
      return res.status(403).json({ error: 'Sem permissão.' });
    }

    const rows = await executeOracleSql(
      'SELECT META_JSON, UPDATED_AT FROM ENG_STUDENT_META WHERE USER_ID = :userId',
      { userId }
    );
    if (!rows.length) {
      return res.json({
        placementLevel: '',
        placementSkills: null,
        completedSlides: {},
        certifications: {},
        mistakeBook: [],
        accessPlan: 'complete_c2',
        accessExpiresAt: '',
      });
    }

    const raw = rows[0].meta_json ?? rows[0].META_JSON ?? '{}';
    let parsed = {};
    try {
      parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    } catch {
      parsed = {};
    }
    return res.json({
      placementLevel: parsed.placementLevel || '',
      placementSkills: parsed.placementSkills || null,
      completedSlides: parsed.completedSlides || {},
      certifications: parsed.certifications || {},
      mistakeBook: Array.isArray(parsed.mistakeBook) ? parsed.mistakeBook : [],
      accessPlan: parsed.accessPlan || 'complete_c2',
      accessExpiresAt: parsed.accessExpiresAt || '',
      updatedAt: rows[0].updated_at ?? rows[0].UPDATED_AT ?? null,
    });
  } catch (err) {
    return handleError(res, err);
  }
};

export const saveStudentMeta = async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    if (!Number.isInteger(userId)) return res.status(400).json({ error: 'ID inválido.' });
    const isStaff = req.user?.role === 'admin' || req.user?.role === 'teacher';
    if (!isStaff && Number(req.user?.id) !== userId) {
      return res.status(403).json({ error: 'Sem permissão.' });
    }

    const existingRows = await executeOracleSql(
      'SELECT META_JSON FROM ENG_STUDENT_META WHERE USER_ID = :userId',
      { userId }
    );
    let current = {};
    if (existingRows.length) {
      try {
        const raw = existingRows[0].meta_json ?? existingRows[0].META_JSON ?? '{}';
        current = typeof raw === 'string' ? JSON.parse(raw) : raw;
      } catch {
        current = {};
      }
    }

    const incoming = req.body || {};
    const isAdmin = req.user?.role === 'admin' || req.user?.role === 'teacher';
    const merged = {
      placementLevel: incoming.placementLevel !== undefined ? incoming.placementLevel : (current.placementLevel || ''),
      placementSkills: incoming.placementSkills !== undefined ? incoming.placementSkills : (current.placementSkills || null),
      completedSlides: incoming.completedSlides !== undefined ? incoming.completedSlides : (current.completedSlides || {}),
      certifications: incoming.certifications !== undefined ? incoming.certifications : (current.certifications || {}),
      mistakeBook: Array.isArray(incoming.mistakeBook)
        ? incoming.mistakeBook.slice(0, 60)
        : (Array.isArray(current.mistakeBook) ? current.mistakeBook : []),
      accessPlan: isAdmin && incoming.accessPlan !== undefined
        ? String(incoming.accessPlan)
        : (current.accessPlan || 'complete_c2'),
      accessExpiresAt: isAdmin && incoming.accessExpiresAt !== undefined
        ? String(incoming.accessExpiresAt)
        : (current.accessExpiresAt || ''),
    };

    const metaJson = JSON.stringify(merged);
    const ts = nowIso();

    if (existingRows.length) {
      await executeOracleSql(
        'UPDATE ENG_STUDENT_META SET META_JSON = :metaJson, UPDATED_AT = :ts WHERE USER_ID = :userId',
        { metaJson, ts, userId }
      );
    } else {
      await executeOracleSql(
        'INSERT INTO ENG_STUDENT_META (USER_ID, META_JSON, UPDATED_AT) VALUES (:userId, :metaJson, :ts)',
        { userId, metaJson, ts }
      );
    }

    return res.json({ message: 'Metadados sincronizados no Oracle ATP!', ...merged, updatedAt: ts });
  } catch (err) {
    return handleError(res, err);
  }
};
