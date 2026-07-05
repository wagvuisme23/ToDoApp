const express = require('express');
const cors = require('cors');
const todoRoutes = require('./routes/todoRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Todo API đang hoạt động.' });
});

app.use('/api/todos', todoRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Route không tồn tại.' });
});

app.use((err, req, res, next) => {
  console.error('Lỗi không mong muốn:', err);
  res.status(500).json({ message: 'Đã xảy ra lỗi phía server.' });
});

app.listen(PORT, () => {
  console.log(`Todo API đang chạy tại http://localhost:${PORT}`);
});
