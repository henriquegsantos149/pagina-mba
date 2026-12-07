import { build } from 'vite';
import { cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

await build({
  configFile: false,
  root: fileURLToPath(new URL('../matricula/', import.meta.url)),
  base: '/mba-ida/matricula/',
});
cpSync(new URL('../matricula/dist/', import.meta.url), new URL('../dist/matricula/', import.meta.url), { recursive: true });
