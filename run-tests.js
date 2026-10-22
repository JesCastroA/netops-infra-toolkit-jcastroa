const { execSync } = require('child_process');

console.log('=== EJECUTANDO PRUEBAS UNITARIAS Y ANÁLISIS DE COBERTURA ===\n');

try {
  // Ejecuta el script de pruebas definido en package.json solicitando la cobertura
  execSync('npm test -- --coverage', { stdio: 'inherit' });
} catch (error) {
  console.log('\n--------------------------------------------------');
  console.log('⚠️ Se detectaron pruebas fallidas o código sin cobertura en src/.');
  console.log('Revisa la tabla anterior para ver los detalles.');
  console.log('--------------------------------------------------');
}