import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const schema = readFileSync(new URL('../prisma/schema.prisma', import.meta.url), 'utf8');
const diagnostic = readFileSync(
  new URL('../prisma/diagnostics/vayro-live-migration-drift.sql', import.meta.url),
  'utf8',
);

function prismaModelTables(source) {
  return [...source.matchAll(/^model\\s+(\\w+)\\s*\\{([\\s\\S]*?)^\\}/gm)].map((match) => {
    const mapped = match[2].match(/^\\s*@@map\\("([^"]+)"\\)/m);
    return mapped?.[1] ?? match[1];
  });
}

test('live migration drift diagnostic covers every Prisma model table', () => {
  const expected = prismaModelTables(schema);
  const covered = new Set(
    [...diagnostic.matchAll(/\\('TABLE','([^']+)'/g)].map((match) => match[1]),
  );

  assert.equal(expected.length, 27, 'update the audited model baseline deliberately when schema changes');
  assert.deepEqual(
    expected.filter((table) => !covered.has(table)),
    [],
    'every Prisma model must have a live-schema presence check',
  );
});

test('live migration drift diagnostic is read-only', () => {
  const withoutComments = diagnostic
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '');

  assert.doesNotMatch(
    withoutComments,
    /\\b(INSERT|UPDATE|DELETE|MERGE|CREATE|ALTER|DROP|TRUNCATE|GRANT|REVOKE|CALL|DO)\\b/i,
    'diagnostic must not contain database state-changing statements',
  );
  assert.match(withoutComments, /\\bSELECT\\b/i);
});
