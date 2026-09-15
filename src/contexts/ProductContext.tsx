import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  Product,
  getProdutos,
  addProduto,
  deleteProduto,
  categorias as defaultCategorias,
} from "@/data/products";

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface ProductContextType {
  products: Product[];
  loading: boolean;
  error: string | null;
  refreshProducts: () => Promise<void>;
  addProduct: (product: Omit<Product, "id" | "dataCadastro">) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  categorias: string[];
  addCategoria: (nome: string) => void;
  deleteCategoria: (nome: string) => void;
}

// ─── Contexto ────────────────────────────────────────────────────────────────

const ProductContext = createContext<ProductContextType | null>(null);

const CAT_STORAGE_KEY = "validate_categorias";

function loadCategorias(): string[] {
  try {
    const stored = localStorage.getItem(CAT_STORAGE_KEY);
    if (stored) return JSON.parse(stored) as string[];
  } catch {}
  return defaultCategorias;
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [categorias, setCategorias] = useState<string[]>(loadCategorias);

  const carregarEstoque = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProdutos();
      setProducts(data || []);
    } catch (err) {
      console.error("Erro ao carregar produtos do Firestore:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Erro desconhecido ao carregar produtos do banco de dados."
      );
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Carrega os produtos do Firestore na montagem do contexto
  useEffect(() => {
    carregarEstoque();
  }, [carregarEstoque]);

  // Persiste categorias no localStorage
  useEffect(() => {
    localStorage.setItem(CAT_STORAGE_KEY, JSON.stringify(categorias));
  }, [categorias]);

  // ─── Mutations ──────────────────────────────────────────────────────────────

  const addProduct = useCallback(
    async (data: Omit<Product, "id" | "dataCadastro">) => {
      const newProduct: Omit<Product, "id"> = {
        ...data,
        dataCadastro: new Date().toISOString().split("T")[0],
      };
      const id = await addProduto(newProduct);
      setProducts((prev) => [...prev, { ...newProduct, id }]);
    },
    []
  );

  const deleteProduct = useCallback(async (id: string) => {
    await deleteProduto(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addCategoria = useCallback((nome: string) => {
    setCategorias((prev) => [...prev, nome]);
  }, []);

  const deleteCategoria = useCallback((nome: string) => {
    setCategorias((prev) => prev.filter((c) => c !== nome));
  }, []);

  // ─── Value memoizado ────────────────────────────────────────────────────────

  const value = useMemo<ProductContextType>(
    () => ({
      products,
      loading,
      error,
      refreshProducts: carregarEstoque,
      addProduct,
      deleteProduct,
      categorias,
      addCategoria,
      deleteCategoria,
    }),
    [products, loading, error, carregarEstoque, addProduct, deleteProduct, categorias, addCategoria, deleteCategoria]
  );

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used within ProductProvider");
  return ctx;
}
