import React from 'react';

function formatDate(isoString) {
  try {
    return new Date(isoString).toLocaleString('vi-VN');
  } catch (_) {
    return '';
  }
}

export default function TodoItem({ todo, onToggle, onEdit, onDelete, onDetail, disabled }) {
  return (
    <li className={`todo-item ${todo.completed ? 'todo-item--done' : ''}`}>
      <label className="todo-item__checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          disabled={disabled}
        />
      </label>

      <div className="todo-item__content">
        <p className="todo-item__title">{todo.title}</p>
        {todo.description && (
          <div className="todo-item__description-wrapper">
            <p className="todo-item__description">{todo.description}</p>
            {todo.description.length > 100 && (
              <span className="todo-item__description-indicator">...</span>
            )}
          </div>
        )}
        <p className="todo-item__meta">Cập nhật: {formatDate(todo.updatedAt)}</p>
      </div>

      <div className="todo-item__actions">
        <button
          className="btn-icon"
          onClick={() => onDetail(todo)}
          disabled={disabled}
          title="Xem chi tiết"
        >
          👁️
        </button>
        <button className="btn-icon" onClick={() => onEdit(todo)} disabled={disabled} title="Sửa">
          ✏️
        </button>
        <button
          className="btn-icon"
          onClick={() => onDelete(todo.id)}
          disabled={disabled}
          title="Xóa"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
