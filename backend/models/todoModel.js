const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'todos.json');

// Đảm bảo file dữ liệu luôn tồn tại để tránh lỗi khi đọc lần đầu
function ensureDataFile() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]', 'utf-8');
  }
}

function readAll() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const data = JSON.parse(raw || '[]');
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error('Lỗi đọc file dữ liệu, trả về danh sách rỗng:', err.message);
    return [];
  }
}

function writeAll(todos) {
  ensureDataFile();
  // Ghi file tạm trước rồi đổi tên để giảm rủi ro mất dữ liệu khi ghi đè
  const tmpFile = DATA_FILE + '.tmp';
  fs.writeFileSync(tmpFile, JSON.stringify(todos, null, 2), 'utf-8');
  fs.renameSync(tmpFile, DATA_FILE);
}

module.exports = { readAll, writeAll };
