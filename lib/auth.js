'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '..', 'data');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');
const SECRET_FILE = path.join(DATA_DIR, 'session.key');

function ensureDir() {
  fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
}

function derive(password, salt) {
  return crypto.scryptSync(String(password), salt, 64, { N: 16384, r: 8, p: 1 });
}

/** Create or replace the admin account. Only a salted scrypt hash is stored. */
function saveAdmin(username, password) {
  ensureDir();
  const salt = crypto.randomBytes(16);
  const record = {
    username: String(username),
    salt: salt.toString('hex'),
    hash: derive(password, salt).toString('hex'),
    createdAt: new Date().toISOString()
  };
  fs.writeFileSync(ADMIN_FILE, JSON.stringify(record, null, 2), { mode: 0o600 });
}

function loadAdmin() {
  try {
    return JSON.parse(fs.readFileSync(ADMIN_FILE, 'utf8'));
  } catch {
    return null;
  }
}

function hasAdmin() {
  return loadAdmin() !== null;
}

function safeEqual(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/** Constant-ish time check: always runs scrypt, even when no admin exists. */
function verify(username, password) {
  const admin = loadAdmin();
  const salt = admin ? Buffer.from(admin.salt, 'hex') : Buffer.alloc(16);
  const candidate = derive(password, salt);
  if (!admin) return false;
  const passOk = crypto.timingSafeEqual(candidate, Buffer.from(admin.hash, 'hex'));
  const userOk = safeEqual(username, admin.username);
  return passOk && userOk;
}

/** Session signing key: generated once, kept in data/session.key (not in .env). */
function sessionSecret() {
  try {
    const existing = fs.readFileSync(SECRET_FILE, 'utf8').trim();
    if (existing.length >= 64) return existing;
  } catch {
    /* fall through and create one */
  }
  ensureDir();
  const secret = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(SECRET_FILE, secret, { mode: 0o600 });
  return secret;
}

module.exports = { saveAdmin, hasAdmin, verify, sessionSecret, safeEqual };
