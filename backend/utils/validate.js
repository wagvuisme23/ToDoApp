const TITLE_MAX_LENGTH = 200;
const DESCRIPTION_MAX_LENGTH = 1000;

function validateTodoInput(body, { partial = false } = {}) {
  const errors = [];

  if (!body || typeof body !== 'object') {
    return { valid: false, errors: ['Dữ liệu gửi lên không hợp lệ.'] };
  }

  const { title, description, completed } = body;

  // title là bắt buộc khi tạo mới
  if (!partial || title !== undefined) {
    if (title === undefined || title === null || typeof title !== 'string') {
      errors.push('Tiêu đề (title) là bắt buộc và phải là chuỗi.');
    } else if (title.trim().length === 0) {
      errors.push('Tiêu đề không được để trống hoặc chỉ chứa khoảng trắng.');
    } else if (title.trim().length > TITLE_MAX_LENGTH) {
      errors.push(`Tiêu đề không được vượt quá ${TITLE_MAX_LENGTH} ký tự.`);
    }
  }

  if (description !== undefined && description !== null) {
    if (typeof description !== 'string') {
      errors.push('Mô tả (description) phải là chuỗi.');
    } else if (description.length > DESCRIPTION_MAX_LENGTH) {
      errors.push(`Mô tả không được vượt quá ${DESCRIPTION_MAX_LENGTH} ký tự.`);
    }
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    errors.push('Trạng thái hoàn thành (completed) phải là kiểu boolean.');
  }

  return { valid: errors.length === 0, errors };
}

module.exports = { validateTodoInput, TITLE_MAX_LENGTH, DESCRIPTION_MAX_LENGTH };
