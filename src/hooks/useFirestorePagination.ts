import { useState, useCallback, useEffect } from "react";
import type { QueryDocumentSnapshot, DocumentData } from "firebase/firestore";
import { getProdutosPaginados, type Product } from "@/data/products";

interface UseFirestorePaginationOptions {
  pageSize?: number;
  autoLoad?: boolean;
}

export function useFirestorePagination({
  pageSize = 10,
  autoLoad = true,
}: UseFirestorePaginationOptions = {}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastDoc, setLastDoc] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [history, setHistory] = useState<(QueryDocumentSnapshot<DocumentData> | null)[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const loadPage = useCallback(
    async (cursor: QueryDocumentSnapshot<DocumentData> | null = null) => {
      setLoading(true);
      setError(null);
      try {
        const response = await getProdutosPaginados({ pageSize, lastDoc: cursor });
        setProducts(response.produtos);
        setLastDoc(response.lastDoc);
        setHasMore(response.hasMore);
      } catch (err) {
        console.error("Erro na paginação do Firestore:", err);
        setError("Falha ao carregar página de produtos.");
      } finally {
        setLoading(false);
      }
    },
    [pageSize]
  );

  const nextPage = useCallback(() => {
    if (!hasMore || !lastDoc || loading) return;
    setHistory((prev) => [...prev, lastDoc]);
    setPage((prev) => prev + 1);
    loadPage(lastDoc);
  }, [hasMore, lastDoc, loading, loadPage]);

  const prevPage = useCallback(() => {
    if (page <= 1 || loading) return;
    const newHistory = [...history];
    newHistory.pop(); // remove o atual
    const previousCursor = newHistory[newHistory.length - 1] || null;
    setHistory(newHistory);
    setPage((prev) => Math.max(1, prev - 1));
    loadPage(previousCursor);
  }, [page, history, loading, loadPage]);

  const refresh = useCallback(() => {
    setHistory([]);
    setPage(1);
    loadPage(null);
  }, [loadPage]);

  useEffect(() => {
    if (autoLoad) {
      loadPage(null);
    }
  }, [autoLoad, loadPage]);

  return {
    products,
    loading,
    error,
    page,
    hasMore,
    nextPage,
    prevPage,
    refresh,
  };
}

export default useFirestorePagination;
