import assert from 'node:assert/strict';
import test from 'node:test';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { loanService } from '../../src/services/loanService.js';
import { fixture } from '../fixtures/database.js';

function addReader(db, now) {
  return Number(
    db
      .prepare(
        `INSERT INTO readers (code, full_name, name_search, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?)`,
      )
      .run('RENEWALTEST', 'Độc giả thử nghiệm', 'độc giả thử nghiệm', now, now).lastInsertRowid,
  );
}

test('US-07: renewal confirmation extends a due-today loan once and records its event', async (t) => {
  const { db, create } = fixture(t);
  const borrowedAt = new Date('2026-11-08T06:00:00.000Z');
  const today = new Date('2026-11-22T06:00:00.000Z');
  const bookId = create({ total_quantity: '1' });
  const readerId = addReader(db, borrowedAt.toISOString());
  const service = loanService(db, { clock: () => borrowedAt });
  const { id } = service.borrow({ readerId, bookId });
  const loanApp = createApp(db, { auth: false, clock: () => today });

  await request(loanApp)
    .get(`/loans/${id}/renew`)
    .expect(200)
    .expect(/Hạn trả mới:.*2026-12-06/);
  await request(loanApp)
    .post(`/loans/${id}/renew`)
    .type('form')
    .send({})
    .expect(422)
    .expect(/Vui lòng xác nhận trước khi gia hạn/);

  const stockBefore = db.prepare('SELECT total_quantity, available_quantity FROM books').get();
  await request(loanApp)
    .post(`/loans/${id}/renew`)
    .type('form')
    .send({ confirm: 'yes' })
    .expect(303)
    .expect('Location', `/loans?notice=renewed&loan=${id}`);

  assert.deepEqual(db.prepare('SELECT due_on, renew_count FROM loans WHERE id=?').get(id), {
    due_on: '2026-12-06',
    renew_count: 1,
  });
  assert.deepEqual(
    db
      .prepare(
        `SELECT event_type, previous_due_on, new_due_on FROM loan_events
        WHERE loan_id=? ORDER BY id`,
      )
      .all(id),
    [
      { event_type: 'BORROW', previous_due_on: null, new_due_on: '2026-11-22' },
      { event_type: 'RENEW', previous_due_on: '2026-11-22', new_due_on: '2026-12-06' },
    ],
  );
  assert.deepEqual(
    db.prepare('SELECT total_quantity, available_quantity FROM books').get(),
    stockBefore,
  );
  await request(loanApp)
    .post(`/loans/${id}/renew`)
    .type('form')
    .send({ confirm: 'yes' })
    .expect(409)
    .expect(/Lượt mượn đã gia hạn một lần/);
  assert.equal(
    db
      .prepare("SELECT count(*) FROM loan_events WHERE loan_id=? AND event_type='RENEW'")
      .pluck()
      .get(id),
    1,
  );
});

test('US-07: overdue and returned loans cannot be renewed', (t) => {
  const { db, create } = fixture(t);
  let now = new Date('2026-11-08T06:00:00.000Z');
  const bookId = create({ total_quantity: '1' });
  const readerId = addReader(db, now.toISOString());
  const service = loanService(db, { clock: () => now });
  const { id } = service.borrow({ readerId, bookId });

  now = new Date('2026-11-23T06:00:00.000Z');
  assert.throws(() => service.renewal(id), { status: 409 });
  service.returnLoan({ loanId: id });
  now = new Date('2026-11-22T06:00:00.000Z');
  assert.throws(() => service.renewal(id), { status: 409 });
  assert.equal(
    db
      .prepare("SELECT count(*) FROM loan_events WHERE loan_id=? AND event_type='RENEW'")
      .pluck()
      .get(id),
    0,
  );
});

test('US-07: a failed renewal event rolls back the due date and renewal count', (t) => {
  const { db, create } = fixture(t);
  let now = new Date('2026-11-08T06:00:00.000Z');
  const bookId = create({ total_quantity: '1' });
  const readerId = addReader(db, now.toISOString());
  const service = loanService(db, { clock: () => now });
  const { id } = service.borrow({ readerId, bookId });
  const stockBefore = db.prepare('SELECT total_quantity, available_quantity FROM books').get();

  now = new Date('2026-11-20T06:00:00.000Z');
  db.exec(`CREATE TRIGGER fail_renewal_event BEFORE INSERT ON loan_events
    WHEN NEW.event_type='RENEW'
    BEGIN SELECT RAISE(ABORT, 'injected renewal event failure'); END`);

  assert.throws(() => service.renewLoan({ loanId: id }), /injected renewal event failure/);
  assert.deepEqual(db.prepare('SELECT due_on, renew_count FROM loans WHERE id=?').get(id), {
    due_on: '2026-11-22',
    renew_count: 0,
  });
  assert.deepEqual(
    db.prepare('SELECT total_quantity, available_quantity FROM books').get(),
    stockBefore,
  );
  assert.equal(
    db
      .prepare("SELECT count(*) FROM loan_events WHERE loan_id=? AND event_type='RENEW'")
      .pluck()
      .get(id),
    0,
  );
});
