import React, { useState } from 'react';

const TITLE_MAX_LENGTH = 200;

export default function TodoForm({ onAdd, isSubmitting }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Vui lòng nhập tiêu đề công việc.');
      return;
    }
    if (trimmedTitle.length > TITLE_MAX_LENGTH) {
      setError(`Tiêu đề không được vượt quá ${TITLE_MAX_LENGTH} ký tự.`);
      return;
    }

    setError('');
    onAdd({ title: trimmedTitle, description: description.trim() });
    setTitle('');
    setDescription('');
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <div className="todo-form__row">
        <input
          type="text"
          placeholder="Nhập tên công việc..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={TITLE_MAX_LENGTH}
          aria-label="Tiêu đề công việc"
        />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Đang thêm...' : '+ Thêm việc'}
        </button>
      </div>
      <textarea
        placeholder="Mô tả (không bắt buộc)..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="todo-form__description"
        aria-label="Mô tả công việc"
        rows={3}
      />
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
