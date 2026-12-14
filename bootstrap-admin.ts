import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { pool } from './db.js';

const email = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim();
const password = process.env.BOOTSTRAP_ADMIN_PASSWORD;
if (!email || !password || password.length < 12) throw new Error('Set BOOTSTRAP_ADMIN_EMAIL and a BOOTSTRAP_ADMIN_PASSWORD of 12+ characters');

const hash = await bcrypt.hash(password, 12);
// Creates the admin, or resets the password of the existing one to the value currently in Render.
await pool.query(
  "INSERT INTO users(public_id,full_name,email,password_hash,role,status) VALUES($1,'Future Focus Administrator',lower($2),$3,'ADMIN','ACTIVE') ON CONFLICT(email) DO UPDATE SET password_hash=EXCLUDED.password_hash, role='ADMIN', status='ACTIVE', updated_at=now()",
  ['FFA-ADMIN-' + Date.now(), email, hash],
);
console.log('Admin account ready for ' + email.toLowerCase());
await pool.end();
