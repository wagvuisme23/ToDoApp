const { v4: uuidv4 } = require('uuid');
const { readAll, writeAll } = require('../models/todoModel');
const { validateTodoInput } = require('../utils/validate');

// GET /api/todos?search=&status=&sortBy=&order=&page=&limit=
function getTodos(req, res) {
  let todos = readAll();

  const { search, status, sortBy, order, page, limit } = req.query;

  // Lọc theo trạng thái
  if (status && ['completed', 'active'].includes(status)) {
    todos = todos.filter((t) =>
      status === 'completed' ? t.completed === true : t.completed === false
    );
  }

  // Tìm kiếm theo tiêu đề hoặc mô tả (không phân biệt hoa thường)
  if (search && typeof search === 'string' && search.trim() !== '') {
    const keyword = search.trim().toLowerCase();
    todos = todos.filter(
      (t) =>
        t.title.toLowerCase().includes(keyword) ||
        (t.description || '').toLowerCase().includes(keyword)
    );
  }

  // Sắp xếp
  const sortField = ['title', 'createdAt', 'updatedAt'].includes(sortBy) ? sortBy : 'createdAt';
  const sortOrder = order === 'asc' ? 1 : -1;
  todos = [...todos].sort((a, b) => {
    if (sortField === 'title') {
      return a.title.localeCompare(b.title) * sortOrder;
    }
    return (new Date(a[sortField]) - new Date(b[sortField])) * sortOrder;
  });

  const totalItems = todos.length;

  // Phân trang
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  let paginated = todos;
  let pagination = null;

  if (!isNaN(pageNum) && !isNaN(limitNum) && pageNum > 0 && limitNum > 0) {
    const start = (pageNum - 1) * limitNum;
    paginated = todos.slice(start, start + limitNum);
    pagination = {
      page: pageNum,
      limit: limitNum,
      totalItems,
      totalPages: Math.ceil(totalItems / limitNum) || 1,
    };
  }

  res.json({ data: paginated, pagination, totalItems });
}

// GET /api/todos/:id
function getTodoById(req, res) {
  const todos = readAll();
  const todo = todos.find((t) => t.id === req.params.id);
  if (!todo) {
    return res.status(404).json({ message: 'Không tìm thấy công việc với id đã cho.' });
  }
  res.json({ data: todo });
}

// POST /api/todos
function createTodo(req, res) {
  const { valid, errors } = validateTodoInput(req.body);
  if (!valid) {
    return res.status(400).json({ message: 'Dữ liệu không hợp lệ.', errors });
  }

  const todos = readAll();
  const now = new Date().toISOString();
  const newTodo = {
    id: uuidv4(),
    title: req.body.title.trim(),
    description: (req.body.description || '').trim(),
    completed: Boolean(req.body.completed) || false,
    createdAt: now,
    updatedAt: now,
  };

  todos.push(newTodo);
  writeAll(todos);

  res.status(201).json({ data: newTodo });
}

// PUT /api/todos/:id
function updateTodo(req, res) {
  const { valid, errors } = validateTodoInput(req.body, { partial: true });
  if (!valid) {
    return res.status(400).json({ message: 'Dữ liệu không hợp lệ.', errors });
  }

  const todos = readAll();
  const index = todos.findIndex((t) => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Không tìm thấy công việc với id đã cho.' });
  }

  const existing = todos[index];
  const updated = {
    ...existing,
    ...(req.body.title !== undefined && { title: req.body.title.trim() }),
    ...(req.body.description !== undefined && { description: req.body.description.trim() }),
    ...(req.body.completed !== undefined && { completed: req.body.completed }),
    updatedAt: new Date().toISOString(),
  };

  todos[index] = updated;
  writeAll(todos);

  res.json({ data: updated });
}

// PATCH /api/todos/:id/toggle
function toggleTodo(req, res) {
  const todos = readAll();
  const index = todos.findIndex((t) => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Không tìm thấy công việc với id đã cho.' });
  }

  todos[index].completed = !todos[index].completed;
  todos[index].updatedAt = new Date().toISOString();
  writeAll(todos);

  res.json({ data: todos[index] });
}

// DELETE /api/todos/:id
function deleteTodo(req, res) {
  const todos = readAll();
  const index = todos.findIndex((t) => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Không tìm thấy công việc với id đã cho.' });
  }

  const [deleted] = todos.splice(index, 1);
  writeAll(todos);

  res.json({ data: deleted, message: 'Đã xóa công việc thành công.' });
}

module.exports = {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
};
