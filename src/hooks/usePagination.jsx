import { useState, useCallback, useMemo } from 'react';

export function usePagination({
  totalItems,
  initialPage = 1,
  initialItemsPerPage = 20
}) {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [itemsPerPage, setItemsPerPage] = useState(initialItemsPerPage);

  // Calculate total pages
  const totalPages = useMemo(() => Math.ceil(totalItems / itemsPerPage), [totalItems, itemsPerPage]);

  // Ensure current page is valid whenever the dependent values change
  const validatedCurrentPage = useMemo(() => {
    if (currentPage < 1) return 1;
    if (currentPage > totalPages) return Math.max(1, totalPages);
    return currentPage;
  }, [currentPage, totalPages]);

  // If the validated page is different than the current state, update it
  if (validatedCurrentPage !== currentPage) {
    setCurrentPage(validatedCurrentPage);
  }

  // Page navigation functions
  const goToPage = useCallback((page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  }, [totalPages]);

  const nextPage = useCallback(() => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  }, [totalPages]);

  const prevPage = useCallback(() => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  }, []);

  // Items to display on the current page
  const currentPageItems = useMemo(() => {
    const startIdx = (validatedCurrentPage - 1) * itemsPerPage;
    const endIdx = Math.min(startIdx + itemsPerPage, totalItems);

    // Return array of indices representing items for the current page
    return Array.from({ length: endIdx - startIdx }, (_, i) => startIdx + i);
  }, [validatedCurrentPage, itemsPerPage, totalItems]);

  // Handle itemsPerPage changes
  const handleSetItemsPerPage = useCallback((size) => {
    // Keep the user viewing approximately the same items when changing the page size
    const firstItemIdx = (currentPage - 1) * itemsPerPage;
    const newPage = Math.floor(firstItemIdx / size) + 1;
    setItemsPerPage(size);
    setCurrentPage(newPage);
  }, [currentPage, itemsPerPage]);

  return {
    currentPage: validatedCurrentPage,
    totalPages,
    itemsPerPage,
    totalItems,
    goToPage,
    nextPage,
    prevPage,
    setItemsPerPage: handleSetItemsPerPage,
    currentPageItems
  };
}

export default usePagination;
