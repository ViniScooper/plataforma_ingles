import 'dotenv/config';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { ensureOracleSchema, executeOracleSql } from './src/database/index.js';

async function main() {
  await ensureOracleSchema();

  // Zera tudo para começar do zero (sem alunos antigos)
  await executeOracleSql('DELETE FROM ENG_ATTENDANCES');
  await executeOracleSql('DELETE FROM ENG_STUDENT_EXERCISES');
  await executeOracleSql('DELETE FROM ENG_ENROLLMENTS');
  await executeOracleSql('DELETE FROM ENG_USERS');

  const ts = new Date().toISOString();
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@plataforma.com';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || ('EngAdm#' + crypto.randomBytes(4).toString('hex'));

  const hash = await bcrypt.hash(adminPassword, 10);
  await executeOracleSql(
    `INSERT INTO ENG_USERS (EMAIL, PASSWORD, NAME, USERNAME, ROLE, COINS, STREAK, CREATED_AT, UPDATED_AT)
     VALUES (:email, :password, :name, :username, 'admin', 0, 0, :ts, :ts)`,
    { email: adminEmail, password: hash, name: 'Administrador', username: 'admin', ts }
  );

  const plans = await executeOracleSql('SELECT ID FROM ENG_PLANS');
  if (plans.length === 0) {
    await executeOracleSql(
      `INSERT INTO ENG_PLANS (NAME, DESCRIPTION, LEVEL_NAME, PRICE, HOURS, CREATED_AT, UPDATED_AT)
       VALUES ('English Starter', 'Plano inicial de inglês', 'Beginner', 0, 20, :ts, :ts)`,
      { ts }
    );
  }

  console.log(`ADMIN_EMAIL=${adminEmail}`);
  console.log(`ADMIN_PASSWORD=${adminPassword}`);
  console.log('STUDENTS_COUNT=0');
}

main().catch((err) => {
  console.error('SEED_ERROR:', err.message);
  process.exit(1);
});
