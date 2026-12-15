import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('index.html has the expected title and a form', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  assert.match(html, /<title>\s*Studio Proof Test\s*<\/title>/i);
  assert.match(html, /<form\b[^>]*>[\s\S]*<\/form>/i);
});
