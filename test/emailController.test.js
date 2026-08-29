const test = require('node:test');
const assert = require('node:assert/strict');

const { getInboxView } = require('../src/controllers/emailController');

test('controller composes model data into view payload', () => {
  const inbox = getInboxView();

  assert.equal(inbox.title, 'ProdigyIdle Inbox');
  assert.ok(Array.isArray(inbox.emails));
  assert.equal(inbox.emails.length, 1);
  assert.equal(inbox.emails[0].subject, 'Consulta de producto');
});
