import { expect, test } from '@playwright/test';
import { spawn } from 'node:child_process';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { brokenLinks } from '../../scripts/check-links.ts';

let server: Server;
let base: string;

test.beforeAll(async () => {
  server = createServer((request, response) => {
    response.statusCode = request.url === '/ok' ? 200 : 404;
    response.end();
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

test.afterAll(() => {
  server.close();
});

test('002-RF-007 reporta solo el enlace caído', async () => {
  expect(await brokenLinks([`${base}/ok`, `${base}/caido`])).toEqual([{ url: `${base}/caido`, status: '404' }]);
});

test('002-RF-007 el script avisa sin fallar', async () => {
  const run = spawn(process.execPath, ['scripts/check-links.ts', `${base}/caido`]);
  let output = '';
  run.stdout.on('data', (chunk) => (output += chunk));
  const code = await new Promise((done) => run.on('close', done));
  expect(output).toContain('::warning::');
  expect(code).toBe(0);
});
