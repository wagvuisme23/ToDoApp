import React, { useState } from 'react';

const TITLE_MAX_LENGTH = 200;

export default function EditModal({ todo, onSave, onClose, isSubmitting }) {
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || '');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Tiêu đề không được để trống.');
      return;
    }
    if (trimmedTitle.length > TITLE_MAX_LENGTH) {
      setError(`Tiêu đề không được vượt quá ${TITLE_MAX_LENGTH} ký tự.`);
      return;
    }

    onSave(todo.id, { title: trimmedTitle, description: description.trim() });
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Chỉnh sửa công việc</h3>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="edit-title">Tiêu đề</label>
          <input
            id="edit-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={TITLE_MAX_LENGTH}
            autoFocus
          />

          <label htmlFor="edit-description">Mô tả</label>
          <textarea
            id="edit-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />

          {error && <p className="form-error">{error}</p>}

          <div className="modal__actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
