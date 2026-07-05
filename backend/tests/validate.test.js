const test = require('node:test');
const assert = require('node:assert');
const { validateTodoInput } = require('../utils/validate');

test('từ chối khi thiếu title lúc tạo mới', () => {
  const result = validateTodoInput({ description: 'abc' });
  assert.strictEqual(result.valid, false);
  assert.ok(result.errors.length > 0);
});

test('từ chối khi title chỉ chứa khoảng trắng', () => {
  const result = validateTodoInput({ title: '   ' });
  assert.strictEqual(result.valid, false);
});

test('chấp nhận dữ liệu hợp lệ khi tạo mới', () => {
  const result = validateTodoInput({ title: 'Học ReactJS', description: 'Ôn tập hooks' });
  assert.strictEqual(result.valid, true);
});

test('cho phép bỏ qua title khi update dạng partial', () => {
  const result = validateTodoInput({ completed: true }, { partial: true });
  assert.strictEqual(result.valid, true);
});

test('từ chối khi completed không phải boolean', () => {
  const result = validateTodoInput({ title: 'Test', completed: 'yes' });
  assert.strictEqual(result.valid, false);
});

test('từ chối khi title vượt quá độ dài cho phép', () => {
  const longTitle = 'a'.repeat(201);
  const result = validateTodoInput({ title: longTitle });
  assert.strictEqual(result.valid, false);
});
