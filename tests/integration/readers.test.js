import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { fixture, validBook } from '../fixtures/database.js';
import { normalizeSearch } from '../../src/utils/normalize.js';

test('RD-01: reader CRUD normalizes, searches, archives and keeps codes unique', async (t) => {
  const { app, db } = fixture(t);
  const created = await request(app)
    .post('/readers')
    .type('form')
    .send({ code: 'rd001', full_name: 'NGUYỄN ÁNH' })
    .expect(303);
  const reader = db.prepare('SELECT * FROM readers').get();
  assert.equal(reader.code, 'RD001');
  assert.equal(reader.email, null);
  assert.equal(reader.phone, null);
  assert.equal(reader.name_search, normalizeSearch('NGUYỄN ÁNH'));
  assert.match(created.headers.location, /notice=created/);

  const found = await request(app).get('/readers').query({ q: 'Nguye\u0303\u0302n' }).expect(200);
  assert.match(found.text, /RD001/);

  await request(app)
    .post(`/readers/${reader.id}`)
    .type('form')
    .send({ code: 'rd002', full_name: 'Nguyễn Ánh mới', email: 'reader@example.test' })
    .expect(303);
  assert.equal(
    db.prepare('SELECT full_name FROM readers WHERE id = ?').get(reader.id).full_name,
    'Nguyễn Ánh mới',
  );
  await request(app)
    .post(`/readers/${reader.id}/archive`)
    .type('form')
    .send({ confirm: 'yes' })
    .expect(303);
  assert.equal(
    db.prepare('SELECT is_active FROM readers WHERE id = ?').get(reader.id).is_active,
    0,
  );
  assert.equal(db.prepare('SELECT count(*) AS total FROM readers').get().total, 1);
  await request(app)
    .post('/readers')
    .type('form')
    .send({ code: 'RD002', full_name: 'Tên khác' })
    .expect(409);
});

test('RD-02: invalid fields and unknown form fields are rejected without inserts', async (t) => {
  const { app, db } = fixture(t);
  for (const reader of [
    { code: 'bad code', full_name: 'Tên' },
    { code: 'RD001', full_name: '' },
    { code: 'RD001', full_name: 'Tên', email: 'not-an-email' },
    { code: 'RD001', full_name: 'Tên', available_quantity: '100' },
  ]) {
    await request(app).post('/readers').type('form').send(reader).expect(422);
  }
  assert.equal(db.prepare('SELECT count(*) AS total FROM readers').get().total, 0);
});

test('RD-03: readers with open loans cannot be archived', async (t) => {
  const { app, db, create } = fixture(t);
  const readerResponse = await request(app)
    .post('/readers')
    .type('form')
    .send({ code: 'RD001', full_name: 'Độc giả thử' })
    .expect(303);
  const reader = db.prepare('SELECT id FROM readers').get();
  const bookId = create(validBook({ total_quantity: '2' }));
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO loans
      (reader_id, book_id, borrowed_on, due_on, created_at, updated_at)
      VALUES (?, ?, '2026-11-01', '2027-03-01', ?, ?)`,
  ).run(reader.id, bookId, now, now);
  db.prepare('UPDATE books SET available_quantity = 1 WHERE id = ?').run(bookId);

  const response = await request(app)
    .post(`/readers/${reader.id}/archive`)
    .type('form')
    .send({ confirm: 'yes' })
    .expect(409);
  assert.match(response.text, /còn sách chưa trả/);
  assert.equal(
    db.prepare('SELECT is_active FROM readers WHERE id = ?').get(reader.id).is_active,
    1,
  );
  assert.match(readerResponse.headers.location, /notice=created/);
});
