import fs from 'fs/promises';
import path from 'path';

async function ensureFile(file: string) {
  const dir = path.dirname(file);
  await fs.mkdir(dir, { recursive: true });
  try {
    await fs.access(file);
  } catch (e) {
    await fs.writeFile(file, '[]', 'utf-8');
  }
}

export async function readJsonFile(file: string) {
  const p = path.resolve(process.cwd(), file);
  await ensureFile(p);
  const txt = await fs.readFile(p, 'utf-8');
  return JSON.parse(txt || '[]');
}

export async function writeJsonFile(file: string, data: any) {
  const p = path.resolve(process.cwd(), file);
  await ensureFile(p);
  await fs.writeFile(p, JSON.stringify(data, null, 2), 'utf-8');
}
