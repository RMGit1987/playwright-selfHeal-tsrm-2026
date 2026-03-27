export function logLine(level: 'INFO' | 'WARN' | 'ERROR', message: string) {
  console.log(`[${new Date().toISOString()}] [${level}] ${message}`);
}

export const logInfo = (message: string) => logLine('INFO', message);
export const logWarn = (message: string) => logLine('WARN', message);
export const logError = (message: string) => logLine('ERROR', message);
