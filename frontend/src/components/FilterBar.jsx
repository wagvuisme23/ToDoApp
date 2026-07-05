import React from 'react';

export default function FilterBar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  sortBy,
  onSortByChange,
  order,
  onOrderChange,
}) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="🔍 Tìm kiếm theo tên hoặc mô tả..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="filter-bar__search"
      />

      <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
        <option value="all">Tất cả trạng thái</option>
        <option value="active">Chưa hoàn thành</option>
        <option value="completed">Đã hoàn thành</option>
      </select>

      <select value={sortBy} onChange={(e) => onSortByChange(e.target.value)}>
        <option value="createdAt">Sắp xếp: Ngày tạo</option>
        <option value="title">Sắp xếp: Tên</option>
        <option value="updatedAt">Sắp xếp: Cập nhật gần nhất</option>
      </select>

      <select value={order} onChange={(e) => onOrderChange(e.target.value)}>
        <option value="desc">Giảm dần</option>
        <option value="asc">Tăng dần</option>
      </select>
    </div>
  );
}
