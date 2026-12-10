# NetOps Infra Toolkit

Conjunto de utilidades TypeScript para validar y automatizar tareas de
infraestructura cloud de **NetOps Solutions**: validación de bloques CIDR,
nombres de recursos, tamaños de instancia permitidos, y scripts de apoyo
para operaciones (respaldo, configuración de acceso a la nube).

## Instalación

```bash
npm install
```

## Ejecutar las pruebas unitarias

```bash
npm test
```

## Ejecutar las pruebas con cobertura

```bash
npm run test:coverage
```

## Estructura del proyecto

```
src/
  validators/
    cidr-validator.ts
    resource-name-validator.ts
    instance-size-validator.ts
  utils/
    backup-runner.ts
    cloud-config.ts
test/
  validators/
    cidr-validator.test.ts
    resource-name-validator.test.ts
```

## Estrategia de Branching (Gitflow) y Semantic Versioning

- **main**: Rama estable de produccion. Solo recibe cambios mediante Pull Requests aprobados desde `release/*` o `hotfix/*`.
- **develop**: Rama principal de integracion continua donde convergen las nuevas funcionalidades.
- **feature/***: Ramas de desarrollo aislado para nuevas caracteristicas (ej. `feature/cd-acceptance-deploy`).
- **release/***: Ramas de estabilizacion y preparacion de versiones previas a produccion (ej. `release/1.1.0`).
- **hotfix/***: Ramas de correccion urgente sobre `main` con propagacion posterior a `develop` (ej. `hotfix/1.1.1`).

### Versionamiento Semantico (SemVer - MAJOR.MINOR.PATCH)
- `v1.0.0`: Version inicial base y configuracion de CI/security gates.
- `v1.1.0`: Incorporacion de pruebas de aceptacion y despliegue continuo simulado con aprobacion en GitHub Environments.
- `v1.1.1`: Correccion rapida via hotfix sobre validaciones de infraestructura.
