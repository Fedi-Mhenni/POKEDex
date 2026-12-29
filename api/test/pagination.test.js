const test = require('node:test');
const assert = require('node:assert');
const { lirePagination } = require('../src/pagination');

test('sans paramètre : page 1, limite 50, offset 0', () => {
  const resultat = lirePagination({});
  assert.deepStrictEqual(resultat, { page: 1, limite: 50, offset: 0 });
});

test('page 3 avec 2 par page : on saute les premiers', () => {
  const resultat = lirePagination({ page: '3', limite: '2' });
  assert.deepStrictEqual(resultat, { page: 3, limite: 2, offset: 4 });
});

test('limite au-dessus de 100 : invalide', () => {
  const resultat = lirePagination({ limite: '500' });
  assert.strictEqual(resultat, null);
}); 

test('100 est accepté, 101 est refusé', () => {
  assert.deepStrictEqual(lirePagination({ limite: '100' }), { page: 1, limite: 100, offset: 0 });
  assert.strictEqual(lirePagination({ limite: '101' }), null);
});