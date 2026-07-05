import React from 'react';

function formatDate(isoString) {
  try {
    return new Date(isoString).toLocaleString('vi-VN');
  } catch (_) {
    return '';
  }
}

export default function DetailModal({ todo, onClose, onEdit }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal--detail" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h3>Chi tiết công việc</h3>
          <button className="modal__close-btn" onClick={onClose} title="Đóng">
            ✕
          </button>
        </div>

        <div className="modal__body">
          <div className="detail-section">
            <label className="detail-label">Tiêu đề</label>
            <p className="detail-title">{todo.title}</p>
          </div>

          <div className="detail-section">
            <label className="detail-label">Mô tả</label>
            <div className="detail-description">
              {todo.description ? (
                <p>{todo.description}</p>
              ) : (
                <p className="detail-description--empty">(Chưa có mô tả)</p>
              )}
            </div>
          </div>

          <div className="detail-section">
            <label className="detail-label">Trạng thái</label>
            <p className={`detail-status ${todo.completed ? 'detail-status--done' : ''}`}>
              {todo.completed ? '✓ Hoàn thành' : 'Chưa hoàn thành'}
            </p>
          </div>

          <div className="detail-grid">
            <div className="detail-section">
              <label className="detail-label">Ngày tạo</label>
              <p className="detail-meta">{formatDate(todo.createdAt)}</p>
            </div>
            <div className="detail-section">
              <label className="detail-label">Cập nhật lần cuối</label>
              <p className="detail-meta">{formatDate(todo.updatedAt)}</p>
            </div>
          </div>
        </div>

        <div className="modal__actions">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Đóng
          </button>
          <button type="button" className="btn-primary" onClick={() => {
            onEdit(todo);
            onClose();
          }}>
            Sửa ✏️
          </button>
        </div>
      </div>
    </div>
  );
}
