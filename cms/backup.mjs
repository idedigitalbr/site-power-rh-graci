import { Database } from 'bun:sqlite';
import { cp, mkdir, access } from 'node:fs/promises';
import path from 'node:path';

// VACUUM INTO creates a consistent SQLite snapshot even when WAL is in use.
// The CMS continues using its own libSQL adapter; this connection only makes a backup.
const source = path.resolve('cms/data.db');
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const target = path.resolve('cms/backups', stamp);
await access(source);
await mkdir(path.dirname(target), { recursive: true });
await mkdir(target, { recursive: false });
const db = new Database(source, { readonly: true, create: false });
try {
  db.query('VACUUM INTO ?').run(path.join(target, 'data.db'));
} finally {
  db.close();
}
try {
  await access('cms/media');
  await cp('cms/media', path.join(target, 'media'), { recursive: true, errorOnExist: true, force: false });
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
console.log(`Backup local criado em ${target}`);
