import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const servePkgPath = require.resolve('serve/package.json');
const serveBin = path.join(path.dirname(servePkgPath), 'build', 'main.js');
const port = process.env.PORT || '4173';

const child = spawn(process.execPath, [serveBin, '-s', 'dist', '-l', String(port)], {
  stdio: 'inherit',
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    child.kill(signal);
  });
}

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
