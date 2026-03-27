import fs from 'fs';
import path from 'path';

export type SharedNotesUser = {
  name: string;
  email: string;
  password: string;
};

export function getSeedDir(): string {
  return path.join(process.cwd(), 'playwright', '.seed');
}

export function getSharedNotesUserPath(): string {
  return path.join(getSeedDir(), 'notes-user.json');
}

export function getAuthDir(): string {
  return path.join(process.cwd(), 'playwright', '.auth');
}

export function getNotesStorageStatePath(): string {
  return path.join(getAuthDir(), 'notes-user.json');
}

export function ensureRuntimeDirs(): void {
  fs.mkdirSync(getSeedDir(), { recursive: true });
  fs.mkdirSync(getAuthDir(), { recursive: true });
}

export function readSharedNotesUser(): SharedNotesUser {
  const filePath = getSharedNotesUserPath();
  if (!fs.existsSync(filePath)) {
    throw new Error(`Shared notes user was not found at ${filePath}. Run global setup or prepare:shared-auth first.`);
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as SharedNotesUser;
}

export function writeSharedNotesUser(user: SharedNotesUser): void {
  ensureRuntimeDirs();
  fs.writeFileSync(getSharedNotesUserPath(), `${JSON.stringify(user, null, 2)}\n`, 'utf8');
}
