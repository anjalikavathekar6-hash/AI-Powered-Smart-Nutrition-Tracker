import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const children = [
  spawn(process.execPath, ['src/server.js'], {
    cwd: resolve(root, 'server'),
    stdio: 'inherit'
  }),
  spawn(process.execPath, [resolve(root, 'node_modules/vite/bin/vite.js')], {
    cwd: resolve(root, 'client'),
    stdio: 'inherit'
  })
];

let stopping = false;
let exitCode = 0;

function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  exitCode = code;
  for (const child of children) {
    if (child.exitCode === null && child.signalCode === null) child.kill();
  }
}

for (const child of children) {
  child.on('error', error => {
    console.error('Could not start a project service:', error.message);
    stop(1);
  });
  child.on('exit', code => {
    if (!stopping) stop(code ?? 1);
    if (children.every(process => process.exitCode !== null || process.signalCode !== null)) {
      process.exitCode = exitCode;
    }
  });
}

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
