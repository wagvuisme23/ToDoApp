import React, { useCallback, useEffect, useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import TodoList from './components/TodoList.jsx';
import EditModal from './components/EditModal.jsx';
import DetailModal from './components/DetailModal.jsx';
import * as api from './api/todoApi.js';

const PAGE_SIZE = 5;

export default function App() {
  const [todos, setTodos] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [page, setPage] = useState(1);

  const [editingTodo, setEditingTodo] = useState(null);
  const [detailTodo, setDetailTodo] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadTodos = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.fetchTodos({
        search,
        status: status === 'all' ? undefined : status,
        sortBy,
        order,
        page,
        limit: PAGE_SIZE,
      });
      setTodos(res.data);
      setPagination(res.pagination);
    } catch (err) {
      setError(err.message || 'Không thể tải danh sách công việc. Vui lòng kiểm tra kết nối tới server.');
      setTodos([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  }, [search, status, sortBy, order, page]);

  // Debounce việc gọi API khi người dùng gõ tìm kiếm để tránh gọi liên tục
  useEffect(() => {
    const timer = setTimeout(() => {
      loadTodos();
    }, 300);
    return () => clearTimeout(timer);
  }, [loadTodos]);

  useEffect(() => {
    setPage(1);
  }, [search, status, sortBy, order]);

  async function handleAdd(payload) {
    setIsSubmitting(true);
    setActionError('');
    try {
      await api.createTodo(payload);
      await loadTodos();
    } catch (err) {
      setActionError(err.message || 'Thêm công việc thất bại.');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleToggle(id) {
    setBusyId(id);
    setActionError('');
    try {
      await api.toggleTodo(id);
      await loadTodos();
    } catch (err) {
      setActionError(err.message || 'Cập nhật trạng thái thất bại.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm('Bạn có chắc chắn muốn xóa công việc này?');
    if (!confirmed) return;

    setBusyId(id);
    setActionError('');
    try {
      await api.deleteTodo(id);
      await loadTodos();
    } catch (err) {
      setActionError(err.message || 'Xóa công việc thất bại.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveEdit(id, payload) {
    setIsSubmitting(true);
    setActionError('');
    try {
      await api.updateTodo(id, payload);
      setEditingTodo(null);
      await loadTodos();
    } catch (err) {
      setActionError(err.message || 'Cập nhật công việc thất bại.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>📝 Quản lý công việc</h1>
        <p className="app__subtitle">Todo List - Ứng dụng bài test Intern Developer</p>
      </header>

      <main className="app__main">
        <TodoForm onAdd={handleAdd} isSubmitting={isSubmitting} />

        {actionError && <p className="alert alert--error">{actionError}</p>}

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          order={order}
          onOrderChange={setOrder}
        />

        {loading && <p className="loading-state">Đang tải danh sách công việc...</p>}

        {!loading && error && (
          <div className="alert alert--error">
            <p>{error}</p>
            <button onClick={loadTodos}>Thử lại</button>
          </div>
        )}

        {!loading && !error && (
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onEdit={setEditingTodo}
            onDelete={handleDelete}
            onDetail={setDetailTodo}
            disabledId={busyId}
            pagination={pagination}
            onPageChange={setPage}
          />
        )}
      </main>

      {editingTodo && (
        <EditModal
          todo={editingTodo}
          onSave={handleSaveEdit}
          onClose={() => setEditingTodo(null)}
          isSubmitting={isSubmitting}
        />
      )}

      {detailTodo && (
        <DetailModal
          todo={detailTodo}
          onClose={() => setDetailTodo(null)}
          onEdit={(todo) => {
            setDetailTodo(null);
            setEditingTodo(todo);
          }}
        />
      )}
    </div>
  );
}
