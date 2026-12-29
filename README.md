# CristInA — prototipo v0.3

Prototipo navegable de CristInA, Evidence Intelligence Platform.

## Requisitos
- Node.js 20.9 o superior
- npm 10 o superior

## Ejecución local
```bash
npm install
npm run dev
```
Abrir http://localhost:3000

## Compilación
```bash
npm run build
```

## Despliegue en Netlify
1. Sube la carpeta completa `cristina-prototype` a un repositorio GitHub.
2. En Netlify, importa el repositorio.
3. Build command: `npm run build`.
4. Publish directory: `.next`.
5. Netlify instalará el plugin Next.js declarado en `netlify.toml` y `package.json`.

## Alcance de esta versión
- Interfaz en español y navegación por módulos.
- Alta de candidatos de demostración.
- Creación guiada de investigaciones de demostración.
- Los candidatos nuevos se conservan en el almacenamiento local del navegador.
- Datos ficticios. No hay autenticación, backend, base de datos, integraciones de fuentes ni verificaciones reales.
- No usar para decisiones reales de selección ni cargar datos personales reales.

## Seguridad y privacidad
Esta versión no está preparada para almacenar información real de candidatos. La persistencia local solo sirve para demostrar interacción en el mismo navegador.
