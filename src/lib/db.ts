import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

/**
 * Check if a SQLite database is available at the configured path.
 * On Vercel (serverless), there is no persistent filesystem, so SQLite won't work.
 * We detect this and export a null db so API routes can fall back gracefully.
 */
function isDatabaseAvailable(): boolean {
  const dbUrl = process.env.DATABASE_URL || '';
  // If no DATABASE_URL is set, database is not available
  if (!dbUrl) return false;
  // If the URL points to a local file path, check if the filesystem is available
  if (dbUrl.startsWith('file:')) {
    try {
      const dbPath = dbUrl.replace(/^file:/, '');
      // On Vercel, the /tmp directory is writable but project dirs may not persist
      // Check if the DB file exists or if we're in a writable environment
      const dir = path.dirname(dbPath);
      // If the directory exists, we can use the database
      return fs.existsSync(dir);
    } catch {
      // fs/path may not be available in edge runtime
      return false;
    }
  }
  // For non-file URLs (e.g., PostgreSQL connection strings), assume available
  return true;
}

let _db: PrismaClient | null = null;

try {
  if (isDatabaseAvailable()) {
    _db =
      globalForPrisma.prisma ??
      new PrismaClient({
        log: process.env.NODE_ENV === 'development' ? ['query'] : [],
      });

    if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = _db;
  } else {
    console.warn(
      '[db] SQLite database not available (likely running on Vercel serverless). ' +
      'Database operations will be logged to console instead. ' +
      'To enable database persistence, configure a remote database (e.g., PostgreSQL via Vercel Postgres).'
    );
  }
} catch (error) {
  console.warn('[db] Failed to initialize Prisma client:', error);
}

export const db = _db;

/**
 * Helper to check if the database is available before performing operations.
 * Returns true if db client is initialized and ready.
 */
export function isDbAvailable(): boolean {
  return db !== null;
}
