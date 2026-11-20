'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '..', 'data');
const FILE = path.join(DATA_DIR, 'messages.json');

function readAll() {
  try {
    const parsed = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Write to a temp file then rename, so a crash never leaves half a file.
function writeAll(list) {
  fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  const tmp = FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(list, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, FILE);
}

function add({ name, email, phone, service, message, lang }) {
  const list = readAll();
  const entry = {
    id: crypto.randomUUID(),
    name,
    email,
    phone,
    service,
    message,
    lang,
    read: false,
    createdAt: new Date().toISOString()
  };
  list.unshift(entry);
  writeAll(list);
  return entry;
}

function list({ filter = 'all', q = '' } = {}) {
  const needle = q.trim().toLowerCase();
  return readAll().filter((m) => {
    if (filter === 'unread' && m.read) return false;
    if (!needle) return true;
    return [m.name, m.email, m.phone, m.service, m.message].some((v) =>
      String(v || '').toLowerCase().includes(needle)
    );
  });
}

function counts() {
  const all = readAll();
  return { total: all.length, unread: all.filter((m) => !m.read).length };
}

function setRead(id, read) {
  const all = readAll();
  const item = all.find((m) => m.id === id);
  if (!item) return false;
  item.read = !!read;
  writeAll(all);
  return true;
}

function remove(id) {
  const all = readAll();
  const next = all.filter((m) => m.id !== id);
  if (next.length === all.length) return false;
  writeAll(next);
  return true;
}

module.exports = { add, list, counts, setRead, remove, readAll };
