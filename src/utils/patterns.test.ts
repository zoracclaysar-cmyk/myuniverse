import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LOOP_PATTERNS,
  generatePatternGeometry,
  selectNextPattern,
  toggleCareDate,
  calculateCareStreak,
} from './patterns';

test('selectNextPattern never repeats the previous pattern across consecutive opens', () => {
  let current = LOOP_PATTERNS[0];
  const seen = new Set([current.id]);

  for (let i = 1; i <= LOOP_PATTERNS.length * 2; i++) {
    const next = selectNextPattern(current.id, 1);
    assert.notEqual(next.id, current.id, `Expected pattern after ${current.id} to differ`);
    seen.add(next.id);
    current = next;
  }

  assert.equal(seen.size, LOOP_PATTERNS.length, 'Expected cycle to visit every looping pattern');
});

test('selectNextPattern handles alternate steps without returning previous pattern', () => {
  for (const pattern of LOOP_PATTERNS) {
    for (let step = 0; step < 12; step++) {
      const next = selectNextPattern(pattern.id, step);
      assert.notEqual(next.id, pattern.id);
    }
  }
});

test('generatePatternGeometry produces valid finite SVG paths for every pattern', () => {
  for (const pattern of LOOP_PATTERNS) {
    const geom = generatePatternGeometry(pattern.id);
    assert.ok(geom.outerPaths.length >= 2, `${pattern.id} should have outer looping paths`);
    assert.ok(geom.innerPaths.length >= 1, `${pattern.id} should have inner looping paths`);
    assert.ok(geom.accentPoints.length >= 6, `${pattern.id} should have accent points`);

    for (const d of [...geom.outerPaths, ...geom.innerPaths]) {
      assert.ok(d.startsWith('M'), `${pattern.id} path must start with M`);
      assert.ok(!d.includes('NaN'), `${pattern.id} path must not contain NaN`);
      assert.ok(!d.includes('Infinity'), `${pattern.id} path must not contain Infinity`);
    }
  }
});

test('toggleCareDate adds and removes today cleanly without duplicates', () => {
  const afterAdd = toggleCareDate(['2026-12-28'], '2026-12-29');
  assert.deepEqual(afterAdd, ['2026-12-28', '2026-12-29']);

  const afterRemove = toggleCareDate(afterAdd, '2026-12-29');
  assert.deepEqual(afterRemove, ['2026-12-28']);
});

test('calculateCareStreak counts consecutive days ending today or yesterday', () => {
  assert.equal(calculateCareStreak([], '2026-12-29'), 0);
  assert.equal(
    calculateCareStreak(['2026-12-27', '2026-12-28', '2026-12-29'], '2026-12-29'),
    3
  );
  assert.equal(
    calculateCareStreak(['2026-12-26', '2026-12-27', '2026-12-28'], '2026-12-29'),
    3
  );
  assert.equal(
    calculateCareStreak(['2026-12-20', '2026-12-29'], '2026-12-29'),
    1
  );
});
