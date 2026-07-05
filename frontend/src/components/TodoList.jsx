import React from 'react';
import TodoItem from './TodoItem.jsx';

export default function TodoList({
  todos,
  onToggle,
  onEdit,
  onDelete,
  onDetail,
  disabledId,
  pagination,
  onPageChange,
}) {
  if (todos.length === 0) {
    return <p className="empty-state">Không có công việc nào phù hợp. 🎉</p>;
  }

  return (
    <>
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
            onDetail={onDetail}
            disabled={disabledId === todo.id}
          />
        ))}
      </ul>

      {pagination && pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={pagination.page <= 1}
            onClick={() => onPageChange(pagination.page - 1)}
          >
            ← Trước
          </button>
          <span>
            Trang {pagination.page} / {pagination.totalPages}
          </span>
          <button
            disabled={pagination.page >= pagination.totalPages}
            onClick={() => onPageChange(pagination.page + 1)}
          >
            Sau →
          </button>
        </div>
      )}
    </>
  );
}
