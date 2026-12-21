import { executeOracleSql, col } from './src/database/oracleClient.js';
import { A2_EXERCISES } from './cefr_seed_data/a2_exercises.mjs';
import { B1_EXERCISES } from './cefr_seed_data/b1_exercises.mjs';
import { B2_EXERCISES } from './cefr_seed_data/b2_exercises.mjs';
import { C1_EXERCISES } from './cefr_seed_data/c1_exercises.mjs';
import { C2_EXERCISES } from './cefr_seed_data/c2_exercises.mjs';

const PLAN_ID = 1;
const CONCURRENCY = 6;
const nowIso = () => new Date().toISOString();

const ALL_NEW = [
  ...A2_EXERCISES,
  ...B1_EXERCISES,
  ...B2_EXERCISES,
  ...C1_EXERCISES,
  ...C2_EXERCISES,
];

function validateBeforeInsert(list) {
  const seen = new Set();
  const bad = [];
  for (const ex of list) {
    if (!ex.title || ex.title.includes('&')) bad.push(`BAD_TITLE: ${ex.title}`);
    if (seen.has(ex.title)) bad.push(`DUP_TITLE: ${ex.title}`);
    seen.add(ex.title);
  }
  if (bad.length > 0) {
    throw new Error(`Validação falhou:\n${bad.join('\n')}`);
  }
  console.log(
    `[Seed420] Validado localmente: A2=${A2_EXERCISES.length}, B1=${B1_EXERCISES.length}, B2=${B2_EXERCISES.length}, C1=${C1_EXERCISES.length}, C2=${C2_EXERCISES.length} | TOTAL=${list.length}`
  );
}

async function runPool(items, worker, limit = CONCURRENCY) {
  let idx = 0;
  let ok = 0;
  let fail = 0;
  const errors = [];

  async function next() {
    while (idx < items.length) {
      const i = idx++;
      const item = items[i];
      try {
        await worker(item, i);
        ok++;
        if (ok % 25 === 0 || ok === items.length) {
          console.log(`[Seed420] Progresso: ${ok}/${items.length} inseridos (falhas: ${fail})`);
        }
      } catch (err) {
        fail++;
        errors.push({ title: item.title, error: err?.message || String(err) });
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => next()));
  return { ok, fail, errors };
}

async function main() {
  validateBeforeInsert(ALL_NEW);

  const existingRows = await executeOracleSql('SELECT TITLE FROM ENG_EXERCISES', {}, 20000);
  const existingTitles = new Set(existingRows.map((r) => String(col(r, 'TITLE') || '').trim()));
  console.log(`[Seed420] Já existentes no Oracle ATP: ${existingTitles.size}`);

  const toInsert = ALL_NEW.filter((ex) => !existingTitles.has(ex.title.trim()));
  console.log(`[Seed420] Novos a inserir agora: ${toInsert.length}`);

  if (toInsert.length > 0) {
    const ts = nowIso();
    const res = await runPool(toInsert, async (ex) => {
      await executeOracleSql(
        `INSERT INTO ENG_EXERCISES (TYPE, LEVEL_NAME, TITLE, IS_RPG, CONTENT_JSON, SENTENCE, GAPS_JSON, PLAN_ID, CREATED_AT, UPDATED_AT)
         VALUES (:type, :levelName, :title, 0, :contentJson, NULL, NULL, :planId, :ts, :ts)`,
        {
          type: String(ex.type),
          levelName: String(ex.level),
          title: String(ex.title),
          contentJson: JSON.stringify(ex.content),
          planId: PLAN_ID,
          ts,
        },
        20000
      );
    });
    console.log(`[Seed420] Inserção finalizada: ${res.ok} OK, ${res.fail} falhas.`);
    if (res.errors.length > 0) {
      console.error('[Seed420] Erros:', JSON.stringify(res.errors.slice(0, 10), null, 2));
      process.exitCode = 1;
    }
  }

  // Atribui todas as atividades a todos os alunos em uma única query
  const tsAssign = nowIso();
  await executeOracleSql(
    `INSERT INTO ENG_STUDENT_EXERCISES (USER_ID, EXERCISE_ID, STATUS, CREATED_AT, UPDATED_AT)
     SELECT u.ID, e.ID, 'assigned', :ts, :ts
     FROM ENG_USERS u
     CROSS JOIN ENG_EXERCISES e
     WHERE u.ROLE = 'student'
       AND NOT EXISTS (
         SELECT 1 FROM ENG_STUDENT_EXERCISES se
         WHERE se.USER_ID = u.ID AND se.EXERCISE_ID = e.ID
       )`,
    { ts: tsAssign },
    30000
  );

  const countRows = await executeOracleSql('SELECT COUNT(*) AS TOTAL FROM ENG_EXERCISES', {}, 15000);
  const assignRows = await executeOracleSql(
    'SELECT USER_ID, COUNT(*) AS TOTAL FROM ENG_STUDENT_EXERCISES GROUP BY USER_ID ORDER BY USER_ID',
    {},
    15000
  );
  console.log('[Seed420] Total em ENG_EXERCISES:', col(countRows[0], 'TOTAL'));
  console.log(
    '[Seed420] Atribuídos por aluno:',
    assignRows.map((r) => `user ${col(r, 'USER_ID')}: ${col(r, 'TOTAL')}`).join(', ')
  );
}

main().catch((err) => {
  console.error('[Seed420] Fatal:', err);
  process.exit(1);
});
