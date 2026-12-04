import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
test('published page identifies a successful smoke test', async () => {
  const html = await readFile(new URL('./public/index.html', import.meta.url), 'utf8');
  assert.match(html, /<h1>Workflow ready<\/h1>/);
  assert.match(html, /<title>Workflow smoke test<\/title>/);
});
