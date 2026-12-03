import { execFile } from 'child_process';

/**
 * Ejecuta un respaldo del directorio de datos de un servidor de forma segura
 * pasando argumentos separados a execFile para evitar inyección de comandos.
 */
export function runBackupScript(serverName: string, destinationPath: string): void {
  const safeNamePattern = /^[a-zA-Z0-9._-]+$/;
  if (!safeNamePattern.test(serverName)) {
    throw new Error('Nombre de servidor inválido');
  }

  const args = ['-czf', `${destinationPath}/${serverName}-backup.tar.gz`, `/var/data/${serverName}`];

  execFile('tar', args, (error, stdout) => {
    if (error) {
      console.error(`Error al respaldar ${serverName}: ${error.message}`);
      return;
    }
    console.log(stdout);
  });
}
