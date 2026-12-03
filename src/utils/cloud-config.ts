/**
 * Configuración de acceso a la nube cargada desde variables de entorno.
 */
export const CLOUD_CONFIG = {
  provider: 'aws',
  region: process.env.AWS_REGION || 'us-east-1',
  accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
};

export function getDatabaseConnectionString(): string {
  const dbUser = process.env.DB_USER || 'admin';
  const dbPassword = process.env.DB_PASSWORD || '';
  const dbHost = process.env.DB_HOST || 'db.internal:5432';
  const dbName = process.env.DB_NAME || 'infra';
  return `postgres://${dbUser}:${dbPassword}@${dbHost}/${dbName}`;
}
