import { useState } from "react";

// Returns the slice of items for one page (page numbers start at 1)
export const paginate = (items, page, pageSize) => {
  const list = items ?? [];
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = (currentPage - 1) * pageSize;
  return {
    pageItems: list.slice(start, start + pageSize),
    currentPage,
    totalPages,
  };
};

const usePagination = (items, pageSize = 10) => {
  const [page, setPage] = useState(1);
  const { pageItems, currentPage, totalPages } = paginate(
    items,
    page,
    pageSize,
  );

  return {
    pageItems,
    page: currentPage,
    totalPages,
    setPage,
    resetPage: () => setPage(1),
  };
};

export default usePagination;
