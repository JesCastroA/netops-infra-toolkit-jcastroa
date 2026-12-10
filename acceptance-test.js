const { isValidCidr } = require('./dist/validators/cidr-validator');
const { isValidResourceName } = require('./dist/validators/resource-name-validator');
const { estimateMonthlyCost } = require('./dist/validators/instance-size-validator');

console.log('=== EJECUTANDO PRUEBAS DE ACEPTACION (SMOKE / E2E) ===');

if (!isValidCidr('10.0.1.0/24')) {
  throw new Error('Fallo aceptacion: CIDR valido rechazado');
}
if (isValidResourceName('web-server-')) {
  throw new Error('Fallo aceptacion: nombre terminado en guion aceptado');
}
if (estimateMonthlyCost('medium') !== 25) {
  throw new Error('Fallo aceptacion: calculo de costo incorrecto');
}

console.log('Pruebas de aceptacion superadas exitosamente.');
// Hotfix v1.1.1: verified production release metadata
