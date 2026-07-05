const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/todos';

// Hàm dùng chung để xử lý response và ném lỗi có thông điệp rõ ràng
async function handleResponse(res) {
  let body = null;
  try {
    body = await res.json();
  } catch (_) {
    // response không có body JSON
  }

  if (!res.ok) {
    const message = body?.message || `Lỗi không xác định (mã ${res.status})`;
    const error = new Error(message);
    error.status = res.status;
    error.errors = body?.errors || [];
    throw error;
  }

  return body;
}

export async function fetchTodos(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, value);
    }
  });

  const res = await fetch(`${BASE_URL}?${query.toString()}`);
  return handleResponse(res);
}

export async function createTodo(payload) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function updateTodo(id, payload) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function toggleTodo(id) {
  const res = await fetch(`${BASE_URL}/${id}/toggle`, { method: 'PATCH' });
  return handleResponse(res);
}

export async function deleteTodo(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  return handleResponse(res);
}
